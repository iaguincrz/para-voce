import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Feather, Sparkles } from 'lucide-react';
import { personalizacao } from '../personalizacao';

export function LoveLetterSection() {
  const paragraphs = personalizacao.carta.paragrafos;
  const [visibleCount, setVisibleCount] = useState(2);
  const [autoRevealing, setAutoRevealing] = useState(true);
  const [secretOpen, setSecretOpen] = useState(false);

  const allVisible = visibleCount >= paragraphs.length;

  useEffect(() => {
    if (!autoRevealing || allVisible) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setVisibleCount(paragraphs.length);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 1, paragraphs.length));
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [autoRevealing, allVisible, visibleCount, paragraphs.length]);

  const handleRevealAll = () => {
    setAutoRevealing(false);
    setVisibleCount(paragraphs.length);
  };

  const handleStepNext = () => {
    setAutoRevealing(false);
    setVisibleCount((prev) => Math.min(prev + 1, paragraphs.length));
  };

  return (
    <section
      id="carta"
      className="scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] px-4 py-16 sm:px-6 sm:py-24"
      aria-labelledby="carta-titulo"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center sm:mb-12">
          <p className="mb-2 text-xs font-medium tracking-[0.18em] text-[var(--color-rose-glow)]">
            Carta aberta
          </p>
          <h2
            id="carta-titulo"
            className="text-balance font-serif text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl md:text-5xl"
          >
            {personalizacao.carta.tituloSecao}
          </h2>
        </div>

        <article className="relative rounded-3xl border border-[var(--color-border)] bg-gradient-to-b from-[var(--color-card)]/75 to-[var(--color-bg-secondary)]/90 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.48)] sm:p-10 md:p-14">
          {/* Quiet seal icon */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-5 sm:mb-8">
            <div className="flex items-center gap-2.5 text-xs tracking-wide text-[var(--color-text-secondary)]">
              <Feather className="h-4 w-4 shrink-0 text-[var(--color-rose-glow)]" strokeWidth={1.5} />
              <span>Escrito com calma, pensando em você</span>
            </div>

            {!allVisible && (
              <button
                type="button"
                onClick={handleRevealAll}
                className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap px-3 text-xs font-medium text-[var(--color-rose-glow)] underline decoration-[var(--color-rose-glow)]/45 underline-offset-4 transition-colors hover:text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-rose-glow)]"
              >
                Ler tudo agora
              </button>
            )}
          </div>

          <div className="space-y-5 font-serif text-[19px] leading-[1.7] tracking-[0.01em] text-[var(--color-text-primary)]/95 sm:space-y-6 sm:text-2xl sm:leading-[1.75]">
            {paragraphs.slice(0, visibleCount).map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className={
                  idx === paragraphs.length - 1
                    ? 'pt-2 italic text-[var(--color-rose-glow)]'
                    : undefined
                }
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {!allVisible && (
            <div className="mt-8 flex items-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleStepNext}
                className="cta-shimmer cta-soft-pulse inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-[var(--color-rose-glow)]/45 bg-gradient-to-r from-[var(--color-red-dark)] to-[var(--color-red-primary)] px-5 py-2.5 text-xs font-semibold text-[var(--color-text-primary)] shadow-[0_0_24px_rgba(197,43,74,0.34)] transition-colors hover:border-[var(--color-rose-glow)]/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-rose-glow)]"
              >
                Continuar lendo ({visibleCount}/{paragraphs.length})
              </button>
            </div>
          )}

          {/* Subtle hidden P.S. ornament */}
          <div className="mt-10 flex flex-col items-end border-t border-[var(--color-border)] pt-6">
            <button
              type="button"
              onClick={() => setSecretOpen((prev) => !prev)}
              aria-expanded={secretOpen}
              className="cta-star-pulse inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/85 px-4 text-xs text-[var(--color-rose-glow)] shadow-[0_0_18px_rgba(241,106,131,0.16)] transition-colors hover:border-[var(--color-rose-glow)]/60 hover:text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-rose-glow)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--color-rose-glow)]" />
              <span>{secretOpen ? 'Fechar bilhete' : 'Um pequeno P.S.'}</span>
            </button>

            <AnimatePresence>
              {secretOpen && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="mt-3 max-w-md text-right font-serif text-base italic leading-relaxed text-[var(--color-rose-glow)] sm:text-lg"
                >
                  {personalizacao.carta.bilheteEscondido}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </article>
      </div>
    </section>
  );
}
