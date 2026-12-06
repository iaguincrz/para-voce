/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { personalizacao } from './personalizacao';
import { useMusicPlayer } from './hooks/useMusicPlayer';
import { AmbientCanvas } from './components/AmbientCanvas';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { Navbar } from './components/Navbar';
import { LoveLetterSection } from './components/LoveLetterSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import {
  LightboxPhoto,
  PhotoLightboxModal,
} from './components/PhotoLightboxModal';
import { MusicPlayerSection } from './components/MusicPlayerSection';
import { CounterSection } from './components/CounterSection';
import { ChocolateGiftSection } from './components/ChocolateGiftSection';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { ConstellationSecrets } from './components/ConstellationSecrets';
import { BackToTopButton } from './components/BackToTopButton';
import { Scroll3DReveal } from './components/Scroll3DReveal';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(0);

  // Lightbox state: supports either the full gallery list or a single timeline photo
  const [lightboxPhotos, setLightboxPhotos] = useState<LightboxPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const musicPlayer = useMusicPlayer();

  useEffect(() => {
    if (personalizacao.tituloPagina.trim()) {
      document.title = personalizacao.tituloPagina;
    }
  }, []);

  const galleryLightboxItems: LightboxPhoto[] = useMemo(
    () =>
      personalizacao.galeria.fotos.map((f) => ({
        url: f.url,
        alt: f.alt,
        legenda: f.legenda,
        detalhe: f.detalhe,
      })),
    []
  );

  const handleOpenGift = () => {
    setBurstTrigger((c) => c + 1);
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCelebrate = () => {
    setBurstTrigger((c) => c + 1);
  };

  const handleOpenGalleryPhoto = (index: number) => {
    setLightboxPhotos(galleryLightboxItems);
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] overflow-x-clip bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        {/* Deep nocturnal wine & crimson ambient gradient background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_15%_15%,rgba(197,43,74,0.14),transparent_45%),radial-gradient(circle_at_85%_35%,rgba(241,106,131,0.09),transparent_48%),radial-gradient(circle_at_50%_90%,rgba(48,18,31,0.75),#130D12_72%)]"
        />

        {/* Estrelas sutis e chuva infinita de corações após abrir a carta */}
        <AmbientCanvas burstTrigger={burstTrigger} showHearts={isOpened} />

        {/* Player oculto persistente do YouTube (playsinline para iOS Safari) */}
        <div
          ref={musicPlayer.youtubeContainerRef}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 left-0 z-0 h-[180px] w-[320px] opacity-[0.001]"
        />

        <AnimatePresence mode="wait">
          {!isOpened ? (
            <EnvelopeIntro
              key="intro"
              onStartOpening={musicPlayer.play}
              onOpen={handleOpenGift}
            />
          ) : (
            <motion.div
              key="experience"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20"
            >
              <Navbar
                isPlaying={musicPlayer.isPlaying}
                onToggleMusic={musicPlayer.togglePlay}
              />

              <main id="topo">
                {/* Poetic unfolded introduction header */}
                <section className="px-4 pb-6 pt-10 text-center sm:px-6 sm:pb-10 sm:pt-16">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="mx-auto max-w-2xl"
                  >
                    <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-rose-glow)]">
                      {personalizacao.nomeDela.trim()
                        ? `Um espaço só para ${personalizacao.nomeDela.trim()}`
                        : 'Um espaço feito para você'}
                    </p>
                    <h1 className="mt-3 text-balance font-serif text-4xl font-medium leading-[1.15] tracking-tight text-[var(--color-text-primary)] sm:text-5xl md:text-6xl">
                      Para guardar o que tem sido bonito sentir
                    </h1>
                    <p className="mx-auto mt-4 max-w-lg text-pretty text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                      Explore sem pressa. Cada pedaço aqui foi pensado para
                      lembrar você do quanto a sua presença faz diferença.
                    </p>

                    <div className="mt-8 flex justify-center">
                      <a
                        href="#tempo"
                        aria-label="Ir para o cronômetro"
                        className="cta-halo-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)]/70 text-[var(--color-rose-glow)] shadow-[0_0_22px_rgba(241,106,131,0.18)] transition-colors hover:border-[var(--color-rose-glow)]/70 hover:text-[var(--color-text-primary)]"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </a>
                    </div>
                  </motion.div>
                </section>

                {/* Hairline divider */}
                <div
                  aria-hidden="true"
                  className="mx-auto h-px max-w-md bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent"
                />

                <Scroll3DReveal>
                  <CounterSection />
                </Scroll3DReveal>

                <div
                  aria-hidden="true"
                  className="mx-auto h-px max-w-md bg-gradient-to-r from-transparent via-[var(--color-rose-glow)]/30 to-transparent"
                />

                <Scroll3DReveal>
                  <LoveLetterSection />
                </Scroll3DReveal>

                <div
                  aria-hidden="true"
                  className="mx-auto h-px max-w-md bg-gradient-to-r from-transparent via-[var(--color-rose-glow)]/30 to-transparent"
                />

                <Scroll3DReveal>
                  <PhotoGallerySection
                    onSelectPhoto={handleOpenGalleryPhoto}
                    isPaused={lightboxIndex !== null}
                  />
                </Scroll3DReveal>

                <div
                  aria-hidden="true"
                  className="mx-auto h-px max-w-md bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent"
                />

                <Scroll3DReveal>
                  <MusicPlayerSection player={musicPlayer} />
                </Scroll3DReveal>

                <div
                  aria-hidden="true"
                  className="mx-auto h-px max-w-md bg-gradient-to-r from-transparent via-[var(--color-red-primary)]/35 to-transparent"
                />

                <Scroll3DReveal>
                  <FinalSurpriseSection onCelebrate={handleCelebrate} />
                </Scroll3DReveal>

                <div
                  aria-hidden="true"
                  className="mx-auto h-px max-w-md bg-gradient-to-r from-transparent via-[var(--color-rose-glow)]/30 to-transparent"
                />

                <Scroll3DReveal>
                  <ChocolateGiftSection />
                </Scroll3DReveal>

                <ConstellationSecrets />
              </main>

              <footer className="border-t border-[var(--color-border)] px-14 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-8 text-center text-xs text-[var(--color-text-secondary)]/70">
                <p>
                  Feito especialmente para você · {personalizacao.meuNome}
                </p>
              </footer>

              <BackToTopButton />

              <PhotoLightboxModal
                photos={lightboxPhotos}
                activeIndex={lightboxIndex}
                onClose={handleCloseLightbox}
                onNavigate={setLightboxIndex}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
