import { useCallback, useEffect, useRef, useState } from 'react';
import { personalizacao } from '../personalizacao';
import { RomanticAmbientSynth } from '../utils/ambientAudio';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: {
          data: number;
          target: YTPlayerInstance;
        }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayerInstance;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function extractYouTubeVideoId(url: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export interface MusicPlayerState {
  isPlaying: boolean;
  isMuted: boolean;
  currentTime: number;
  duration: number;
  usingCustomMp3: boolean;
  usingYouTube: boolean;
  youtubeContainerRef: React.RefObject<HTMLDivElement | null>;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  toggleMute: () => void;
  seek: (time: number) => void;
}

export function useMusicPlayer(): MusicPlayerState {
  const youtubeUrl = personalizacao.musica.youtubeUrl?.trim() ?? '';
  const youtubeVideoId = extractYouTubeVideoId(youtubeUrl);
  const mp3Path = personalizacao.musica.caminhoMp3.trim();
  const hasCustomPath = mp3Path.length > 0;
  const startSeconds = personalizacao.musica.inicioSegundos ?? 0;

  const [usingYouTube, setUsingYouTube] = useState(Boolean(youtubeVideoId));
  const [usingCustomMp3, setUsingCustomMp3] = useState(
    !youtubeVideoId && hasCustomPath
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(startSeconds);
  const [duration, setDuration] = useState(
    personalizacao.musica.duracaoMelodiaInternaSegundos || 128
  );

  const youtubeContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const pendingYtPlayRef = useRef(false);
  const wantsToPlayRef = useRef(false);
  const isMutedRef = useRef(isMuted);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<RomanticAmbientSynth | null>(null);
  const hasAppliedInitialSeekRef = useRef(false);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const startSynth = useCallback(() => {
    if (!synthRef.current) {
      synthRef.current = new RomanticAmbientSynth();
    }
    synthRef.current.setMuted(isMutedRef.current);
    synthRef.current.start();
    setIsPlaying(true);
  }, []);

  // 1. Initialize YouTube IFrame API when youtubeVideoId is configured
  useEffect(() => {
    if (!youtubeVideoId) {
      setUsingYouTube(false);
      return;
    }

    let cancelled = false;

    const createPlayer = () => {
      if (
        cancelled ||
        !youtubeContainerRef.current ||
        !window.YT?.Player ||
        ytPlayerRef.current
      ) {
        return;
      }

      const mountTarget = document.createElement('div');
      youtubeContainerRef.current.innerHTML = '';
      youtubeContainerRef.current.appendChild(mountTarget);

      ytPlayerRef.current = new window.YT.Player(mountTarget, {
        videoId: youtubeVideoId,
        width: '320',
        height: '180',
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          start: startSeconds,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            ytReadyRef.current = true;
            setUsingYouTube(true);

            const ytDuration = event.target.getDuration();
            if (Number.isFinite(ytDuration) && ytDuration > 0) {
              setDuration(ytDuration);
            }

            if (isMutedRef.current) {
              event.target.mute();
            } else {
              event.target.unMute();
              event.target.setVolume(100);
            }

            if (pendingYtPlayRef.current) {
              pendingYtPlayRef.current = false;
              if (startSeconds > 0) {
                event.target.seekTo(startSeconds, true);
              }
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            if (cancelled) return;
            // YT.PlayerState: 0 = ENDED, 1 = PLAYING, 2 = PAUSED, 3 = BUFFERING
            if (event.data === 1) {
              setIsPlaying(true);
              const ytDuration = event.target.getDuration();
              if (Number.isFinite(ytDuration) && ytDuration > 0) {
                setDuration(ytDuration);
              }
            } else if (event.data === 2) {
              setIsPlaying(false);
            } else if (event.data === 0) {
              // Loop contínuo
              event.target.seekTo(startSeconds, true);
              event.target.playVideo();
            }
          },
          onError: () => {
            if (cancelled) return;
            setUsingYouTube(false);
            if (pendingYtPlayRef.current || wantsToPlayRef.current) {
              pendingYtPlayRef.current = false;
              startSynth();
            } else {
              setIsPlaying(false);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        createPlayer();
      };

      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.onerror = () => {
          if (!cancelled) {
            setUsingYouTube(false);
          }
        };
        document.body.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      ytReadyRef.current = false;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // noop
        }
        ytPlayerRef.current = null;
      }
    };
  }, [youtubeVideoId, startSeconds, startSynth]);

  // 2. Poll YouTube progress while playing
  useEffect(() => {
    if (!usingYouTube || !isPlaying) return;

    const interval = window.setInterval(() => {
      const player = ytPlayerRef.current;
      if (!player || !ytReadyRef.current) return;
      const t = player.getCurrentTime();
      const d = player.getDuration();
      if (Number.isFinite(t)) setCurrentTime(t);
      if (Number.isFinite(d) && d > 0) setDuration(d);
    }, 250);

    return () => window.clearInterval(interval);
  }, [usingYouTube, isPlaying]);

  // 3. Initialize HTMLAudioElement if a custom MP3 path is configured (and no YouTube)
  useEffect(() => {
    if (youtubeVideoId || !hasCustomPath) {
      setUsingCustomMp3(false);
      return;
    }

    const audio = new Audio(mp3Path);
    audio.preload = 'metadata';
    audio.loop = true;

    const handleLoaded = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
        if (
          !hasAppliedInitialSeekRef.current &&
          startSeconds > 0 &&
          startSeconds < audio.duration
        ) {
          audio.currentTime = startSeconds;
          setCurrentTime(startSeconds);
          hasAppliedInitialSeekRef.current = true;
        }
      }
      setUsingCustomMp3(true);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleError = () => {
      setUsingCustomMp3(false);
      setCurrentTime(0);
    };

    audio.addEventListener('loadedmetadata', handleLoaded);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('error', handleError);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoaded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, [youtubeVideoId, hasCustomPath, mp3Path, startSeconds]);

  // Clean up Web Audio synth on unmount
  useEffect(() => {
    return () => {
      synthRef.current?.dispose();
      synthRef.current = null;
    };
  }, []);

  // Progress timer when internal synth is playing
  useEffect(() => {
    if (!isPlaying || usingCustomMp3 || usingYouTube) return;

    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.25;
        return next >= duration ? 0 : next;
      });
    }, 250);

    return () => window.clearInterval(interval);
  }, [isPlaying, usingCustomMp3, usingYouTube, duration]);

  const play = useCallback(() => {
    wantsToPlayRef.current = true;
    if (usingYouTube && youtubeVideoId) {
      if (ytPlayerRef.current && ytReadyRef.current) {
        if (!isMutedRef.current) {
          ytPlayerRef.current.unMute();
          ytPlayerRef.current.setVolume(100);
        }
        ytPlayerRef.current.playVideo();
        setIsPlaying(true);
      } else {
        pendingYtPlayRef.current = true;
      }
      return;
    }

    if (usingCustomMp3 && audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setUsingCustomMp3(false);
          startSynth();
        });
      return;
    }

    startSynth();
  }, [usingYouTube, youtubeVideoId, usingCustomMp3, startSynth]);

  const pause = useCallback(() => {
    wantsToPlayRef.current = false;
    pendingYtPlayRef.current = false;

    if (usingYouTube && ytPlayerRef.current && ytReadyRef.current) {
      ytPlayerRef.current.pauseVideo();
    }
    if (usingCustomMp3 && audioRef.current) {
      audioRef.current.pause();
    }
    if (synthRef.current) {
      synthRef.current.pause();
    }
    setIsPlaying(false);
  }, [usingYouTube, usingCustomMp3]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const toggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (usingYouTube && ytPlayerRef.current && ytReadyRef.current) {
      if (nextMuted) {
        ytPlayerRef.current.mute();
      } else {
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.setVolume(100);
      }
    }
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
    if (synthRef.current) {
      synthRef.current.setMuted(nextMuted);
    }
  }, [isMuted, usingYouTube]);

  const seek = useCallback(
    (time: number) => {
      const clamped = Math.max(0, Math.min(time, duration));
      setCurrentTime(clamped);
      if (usingYouTube && ytPlayerRef.current && ytReadyRef.current) {
        ytPlayerRef.current.seekTo(clamped, true);
      } else if (usingCustomMp3 && audioRef.current) {
        audioRef.current.currentTime = clamped;
      }
    },
    [duration, usingYouTube, usingCustomMp3]
  );

  return {
    isPlaying,
    isMuted,
    currentTime,
    duration,
    usingCustomMp3,
    usingYouTube,
    youtubeContainerRef,
    play,
    pause,
    togglePlay,
    toggleMute,
    seek,
  };
}
