import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { personalizacao } from '../personalizacao';

interface FinalSurpriseSectionProps {
  onCelebrate: () => void;
}

export function FinalSurpriseSection({ onCelebrate }: FinalSurpriseSectionProps) {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    onCelebrate();
  };

  return (
    <section
      id="surpresa-final"
      className="relative overflow-x-clip px-4 py-16 sm:px-6 sm:py-24"
      aria-labelledby="surpresa-titulo"
    >

      <div className="relative mx-auto max-w-2xl text-center">
        <div>
          <p className="mb-3 text-xs font-medium tracking-[0.18em] text-[var(--color-rose-glow)]">
            Para o que ainda vamos viver
          </p>

          <h2
            id="surpresa-titulo"
            className="text-balance font-serif text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-5xl"
          >
            {personalizacao.surpresaFinal.titulo}
          </h2>

          <div className="mt-8 space-y-5 font-serif text-xl leading-relaxed text-[var(--color-text-primary)]/90 sm:text-2xl">
            {personalizacao.surpresaFinal.mensagem.map((linha, idx) => (
              <p key={idx}>{linha}</p>
            ))}
          </div>

          <p className="mt-8 font-serif text-lg italic text-[var(--color-rose-glow)] sm:text-xl">
            {personalizacao.surpresaFinal.assinatura}
          </p>

          <div className="mt-10 flex flex-col items-center">
            <button
              type="button"
              onClick={handleReveal}
              className="cta-shimmer cta-soft-pulse group inline-flex min-h-[48px] max-w-full items-center justify-center gap-2.5 rounded-full border border-[var(--color-rose-glow)]/50 bg-gradient-to-r from-[var(--color-red-dark)] to-[var(--color-red-primary)] px-6 py-3.5 text-center text-sm font-semibold leading-snug text-[var(--color-text-primary)] shadow-[0_0_38px_rgba(197,43,74,0.36)] transition-transform duration-200 hover:scale-[1.02] hover:shadow-[0_0_48px_rgba(241,106,131,0.48)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-rose-glow)] sm:whitespace-nowrap sm:px-7 sm:text-base"
            >
              <Heart
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                fill="currentColor"
              />
              <span>{personalizacao.surpresaFinal.textoBotao}</span>
            </button>

            <AnimatePresence>
              {revealed && (
                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-8 rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)]/85 p-6 shadow-[0_0_50px_rgba(197,43,74,0.2)] sm:p-8"
                >
                  <Sparkles className="mx-auto mb-3 h-5 w-5 text-[var(--color-rose-glow)]" />
                  <p className="font-serif text-2xl italic leading-relaxed text-[var(--color-text-primary)] sm:text-3xl">
                    {personalizacao.surpresaFinal.mensagemRevelada}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
