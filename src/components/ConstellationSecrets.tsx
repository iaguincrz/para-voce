import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Star } from 'lucide-react';
import { personalizacao } from '../personalizacao';

export function ConstellationSecrets() {
  const [activeStarIndex, setActiveStarIndex] = useState<number | null>(null);

  return (
    <section
      aria-label="Segredos das estrelas"
      className="relative overflow-x-clip px-4 pb-[max(6rem,calc(4.5rem+env(safe-area-inset-bottom)))] pt-6 sm:px-6 sm:pb-32 sm:pt-8"
    >
      {/* Delicate cosmic glow backdrop at the very bottom of the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] bg-[radial-gradient(ellipse_at_bottom,rgba(197,43,74,0.22)_0%,rgba(241,106,131,0.1)_40%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-2xl border-t border-[var(--color-border)] pt-8 text-center">
        <p className="text-xs text-[var(--color-text-secondary)]/75">
          Toque em uma das três estrelas para um pequeno segredo
        </p>

        <div className="mt-3 flex items-center justify-center gap-4">
          {personalizacao.segredos.constelacao.map((_, idx) => {
            const active = activeStarIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveStarIndex(active ? null : idx)}
                aria-label={`Ler segredo da estrela ${idx + 1}`}
                aria-pressed={active}
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-rose-glow)] ${
                  active
                    ? 'border-[var(--color-rose-glow)]/70 bg-[var(--color-card)] text-[var(--color-rose-glow)] shadow-[0_0_24px_rgba(241,106,131,0.38)]'
                    : 'cta-halo-ring cta-star-pulse border-[var(--color-border)] bg-[var(--color-card)]/70 text-[var(--color-rose-glow)] shadow-[0_0_16px_rgba(197,43,74,0.22)] hover:border-[var(--color-rose-glow)]/65 hover:text-[var(--color-text-primary)]'
                }`}
              >
                <Star
                  className="h-4 w-4"
                  fill={active ? 'currentColor' : 'none'}
                />
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeStarIndex !== null && (
            <motion.p
              key={activeStarIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="mx-auto mt-3 max-w-md font-serif text-base italic text-[var(--color-rose-glow)] sm:text-lg"
            >
              “{personalizacao.segredos.constelacao[activeStarIndex]}”
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
