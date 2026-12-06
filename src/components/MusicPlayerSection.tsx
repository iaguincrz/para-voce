import { Disc3, Heart, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { personalizacao } from '../personalizacao';
import { MusicPlayerState } from '../hooks/useMusicPlayer';

interface MusicPlayerSectionProps {
  player: MusicPlayerState;
}

function formatSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function MusicPlayerSection({ player }: MusicPlayerSectionProps) {
  const {
    isPlaying,
    isMuted,
    currentTime,
    duration,
    usingCustomMp3,
    togglePlay,
    toggleMute,
    seek,
  } = player;

  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="musica"
      className="scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] px-4 py-16 sm:px-6 sm:py-24"
      aria-labelledby="musica-titulo"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center sm:mb-12">
          <h2
            id="musica-titulo"
            className="text-balance font-serif text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl md:text-5xl"
          >
            {personalizacao.musica.tituloSecao}
          </h2>
          {personalizacao.musica.mensagemMusica.trim() !== '' && (
            <p className="mx-auto mt-3 max-w-md text-sm text-[var(--color-text-secondary)]">
              {personalizacao.musica.mensagemMusica}
            </p>
          )}
        </div>

        <div className="rounded-3xl border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-card)]/85 via-[var(--color-bg-secondary)]/90 to-[var(--color-bg-primary)]/95 p-6 shadow-[0_24px_75px_rgba(0,0,0,0.52)] sm:p-9">
          <div className="flex flex-col items-center gap-7 sm:flex-row sm:items-center sm:gap-9">
            {/* Disco de vinil realista girando ao tocar */}
            <div className="relative flex shrink-0 items-center justify-center p-2">
              <div
                aria-hidden="true"
                className={`absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(197,43,74,0.34),rgba(241,106,131,0.16),transparent_70%)] blur-xl transition-opacity duration-500 ${
                  isPlaying ? 'opacity-100' : 'opacity-35'
                }`}
              />

              {/* Corpo do disco de vinil */}
              <div
                className="animate-vinyl-slow relative h-40 w-40 rounded-full border border-[var(--color-border)] shadow-[0_18px_50px_rgba(0,0,0,0.75)] sm:h-44 sm:w-44"
                style={{
                  animationPlayState: isPlaying ? 'running' : 'paused',
                  background:
                    'repeating-radial-gradient(circle at center, #110b0e 0px, #110b0e 2.5px, #21131b 3px, #150d12 4.5px)',
                }}
                role="img"
                aria-label={`Disco de vinil da música ${personalizacao.musica.nomeMusica}`}
              >
                {/* Reflexo diagonal característico de vinil (evidencia a rotação) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full opacity-55"
                  style={{
                    background:
                      'conic-gradient(from 25deg, transparent 0deg, rgba(248,233,237,0.16) 28deg, transparent 62deg, transparent 180deg, rgba(241,106,131,0.16) 208deg, transparent 245deg)',
                  }}
                />

                {/* Sulco interno brilhante */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full border border-[var(--color-text-primary)]/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-8 rounded-full border border-[var(--color-rose-glow)]/15"
                />

                {/* Rótulo central do vinil */}
                <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[var(--color-bg-primary)] bg-gradient-to-br from-[var(--color-red-dark)] via-[var(--color-red-primary)] to-[var(--color-rose-glow)] shadow-inner sm:h-[70px] sm:w-[70px]">
                  <Heart
                    className="mb-3 h-3 w-3 text-[var(--color-text-primary)]/90"
                    fill="currentColor"
                  />
                  <span className="mt-1 text-[7px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-primary)]/85">
                    33 RPM
                  </span>
                </div>

                {/* Pino central metálico */}
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--color-text-primary)]/50 bg-[var(--color-bg-primary)] shadow-inner"
                />
              </div>

              {/* Braço / agulha do toca-discos */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-1 top-1 z-10 origin-[14px_14px] transition-transform duration-500 ease-out ${
                  isPlaying ? 'rotate-[22deg]' : 'rotate-[-4deg]'
                }`}
              >
                <div className="relative h-24 w-7">
                  {/* Base do pivô */}
                  <div className="absolute right-1 top-1 h-5 w-5 rounded-full border border-[var(--color-rose-glow)]/45 bg-[var(--color-card)] shadow-md">
                    <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-rose-glow)]" />
                  </div>
                  {/* Haste metálica */}
                  <div className="absolute right-[13px] top-4 h-16 w-0.5 rounded-full bg-gradient-to-b from-[var(--color-text-primary)]/85 to-[var(--color-rose-glow)]/75" />
                  {/* Cápsula da agulha */}
                  <div className="absolute bottom-1 right-2 h-3.5 w-2.5 rotate-[12deg] rounded-sm border border-[var(--color-rose-glow)]/50 bg-[var(--color-card)]" />
                </div>
              </div>
            </div>

            {/* Song details & controls */}
            <div className="w-full min-w-0 flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center gap-2.5 sm:justify-start">
                <Disc3
                  className={`h-4 w-4 text-[var(--color-rose-glow)] ${
                    isPlaying ? 'animate-spin' : ''
                  }`}
                  style={{ animationDuration: '5s' }}
                />
                <span className="text-xs tracking-wide text-[var(--color-rose-glow)]">
                  {isPlaying ? 'Tocando agora' : 'Em pausa'}
                </span>

                {/* Animated audio visualizer bars when playing */}
                {isPlaying && (
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-flex h-3.5 items-end gap-0.5"
                  >
                    <span className="animate-eq-1 h-full w-0.5 rounded-full bg-[var(--color-rose-glow)]" />
                    <span className="animate-eq-2 h-full w-0.5 rounded-full bg-[var(--color-red-primary)]" />
                    <span className="animate-eq-3 h-full w-0.5 rounded-full bg-[var(--color-rose-glow)]" />
                    <span className="animate-eq-4 h-full w-0.5 rounded-full bg-[var(--color-red-primary)]" />
                  </span>
                )}
              </div>

              <h3 className="mt-2 text-balance font-serif text-2xl font-medium leading-tight text-[var(--color-text-primary)] sm:text-3xl">
                {personalizacao.musica.nomeMusica}
              </h3>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                {personalizacao.musica.artista}
              </p>

              {/* Progress Bar */}
              <div className="mt-5">
                <div className="relative flex h-10 items-center">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-border)]/70">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[var(--color-red-dark)] via-[var(--color-red-primary)] to-[var(--color-rose-glow)] transition-[width] duration-150"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={duration}
                    step={0.5}
                    value={currentTime}
                    onChange={(e) => seek(Number(e.target.value))}
                    aria-label="Progresso da música"
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </div>
                <div className="mt-1 flex items-center justify-between font-mono text-xs tabular-nums text-[var(--color-text-secondary)]/80">
                  <span>{formatSeconds(currentTime)}</span>
                  <span>{formatSeconds(duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="mt-5 flex items-center justify-center gap-4 sm:justify-start">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pausar música' : 'Tocar música'}
                  className="cta-shimmer cta-soft-pulse inline-flex min-h-[48px] min-w-[140px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--color-rose-glow)]/50 bg-gradient-to-r from-[var(--color-red-dark)] to-[var(--color-red-primary)] px-6 py-3 text-sm font-semibold text-[var(--color-text-primary)] shadow-[0_0_32px_rgba(197,43,74,0.38)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-rose-glow)]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4 fill-current" />
                      <span>Pausar</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current" />
                      <span>Tocar música</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Ativar som' : 'Silenciar som'}
                  className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/85 text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-rose-glow)]/60 hover:text-[var(--color-rose-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-rose-glow)]"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
              </div>

              <p className="mt-4 text-xs text-[var(--color-text-secondary)]/70">
                {player.usingYouTube
                  ? 'Trilha sonora reproduzida diretamente na página.'
                  : usingCustomMp3
                  ? 'Reproduzindo a sua faixa configurada.'
                  : 'Melodia suave integrada · Você pode trocar em personalizacao.ts.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
