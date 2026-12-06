import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Heart } from 'lucide-react';
import { personalizacao } from '../personalizacao';

interface EnvelopeIntroProps {
  onOpen: () => void;
  onStartOpening?: () => void;
}

export function EnvelopeIntro({ onOpen, onStartOpening }: EnvelopeIntroProps) {
  const [stage, setStage] = useState<'closed' | 'opening' | 'done'>('closed');
  const prefersReducedMotion = useReducedMotion();

  const isOpening = stage !== 'closed';

  const handleOpenClick = () => {
    if (isOpening) return;
    setStage('opening');
    // Dispara o áudio sincronizado no clique para funcionar no Safari do iPhone
    onStartOpening?.();

    if (prefersReducedMotion) {
      setStage('done');
      window.setTimeout(() => {
        onOpen();
      }, 220);
      return;
    }

    window.setTimeout(() => {
      setStage('done');
    }, 680);

    window.setTimeout(() => {
      onOpen();
    }, 1050);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: stage === 'done' ? 0 : 1 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-clip px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[max(2.5rem,env(safe-area-inset-top))] text-center"
    >
      {/* Brilho atmosférico sutil atrás da carta */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(197,43,74,0.22)_0%,rgba(241,106,131,0.1)_45%,transparent_72%)] blur-2xl sm:h-[480px] sm:w-[480px]"
      />

      <div className="relative mx-auto flex w-full max-w-lg flex-col items-center">
        {personalizacao.nomeDela.trim() !== '' && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -10 : 0 }}
            transition={{ duration: 0.45 }}
            className="mb-2 font-serif text-lg italic tracking-wide text-[var(--color-rose-glow)]"
          >
            Para {personalizacao.nomeDela}
          </motion.p>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -14 : 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-balance font-serif text-3xl font-medium leading-[1.15] tracking-tight text-[var(--color-text-primary)] sm:text-4xl md:text-5xl"
        >
          {personalizacao.telaInicial.textoPrincipal}
        </motion.h1>

        {personalizacao.telaInicial.textoSecundario.trim() !== '' && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -10 : 0 }}
            transition={{
              duration: 0.48,
              delay: isOpening ? 0 : 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base"
          >
            {personalizacao.telaInicial.textoSecundario}
          </motion.p>
        )}

        {/* Envelope interativo em 3D */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{
            opacity: 1,
            y: stage === 'done' ? -18 : 0,
            scale: stage === 'done' ? 1.05 : 1,
          }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-9 w-full max-w-[330px] sm:mt-11 sm:max-w-[410px]"
          style={{ perspective: '1400px' }}
        >
          <button
            type="button"
            onClick={handleOpenClick}
            disabled={isOpening}
            aria-label="Abrir envelope da carta"
            className="group relative block h-[215px] w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[var(--color-rose-glow)] sm:h-[250px]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* 1. Fundo interno do envelope */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl border border-[var(--color-border)] bg-gradient-to-b from-[#1D1018] to-[#30121F] shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
            />

            {/* 2. Folha da carta que sai de dentro do envelope */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                y: isOpening ? -98 : 0,
                scale: isOpening ? 1.03 : 0.96,
                opacity: isOpening ? 1 : 0.9,
              }}
              transition={{
                duration: 0.65,
                delay: isOpening ? 0.22 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute inset-x-4 bottom-3 top-4 z-20 flex flex-col justify-between rounded-xl border border-[var(--color-rose-glow)]/30 bg-gradient-to-b from-[#3A1525] via-[#30121F] to-[#1D1018] p-4 shadow-[0_12px_35px_rgba(0,0,0,0.45)] sm:inset-x-5 sm:p-6"
            >
              <div>
                <p className="text-[10px] font-medium tracking-[0.2em] text-[var(--color-rose-glow)]">
                  Carta aberta
                </p>
                <p className="mt-1 font-serif text-lg italic leading-snug text-[var(--color-text-primary)] sm:text-xl">
                  {personalizacao.carta.tituloSecao}
                </p>
                <div className="mt-3 space-y-2">
                  <div className="h-px w-full bg-[var(--color-border)]" />
                  <div className="h-px w-5/6 bg-[var(--color-border)]/80" />
                  <div className="h-px w-4/6 bg-[var(--color-border)]/80" />
                </div>
              </div>
              <p className="font-serif text-xs italic text-[var(--color-rose-glow)]/85">
                Com carinho, para você...
              </p>
            </motion.div>

            {/* 3. Bolso frontal do envelope (dobras laterais e inferior) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-2xl"
            >
              <svg
                viewBox="0 0 400 250"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <defs>
                  <linearGradient id="env-left" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2A111C" />
                    <stop offset="100%" stopColor="#1A0E15" />
                  </linearGradient>
                  <linearGradient id="env-right" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2D121E" />
                    <stop offset="100%" stopColor="#190D14" />
                  </linearGradient>
                  <linearGradient id="env-bottom" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#1D1018" />
                    <stop offset="100%" stopColor="#351423" />
                  </linearGradient>
                </defs>
                {/* Dobra esquerda */}
                <polygon
                  points="0,0 202,132 0,250"
                  fill="url(#env-left)"
                  stroke="rgba(81,35,54,0.65)"
                  strokeWidth="1"
                />
                {/* Dobra direita */}
                <polygon
                  points="400,0 198,132 400,250"
                  fill="url(#env-right)"
                  stroke="rgba(81,35,54,0.65)"
                  strokeWidth="1"
                />
                {/* Dobra inferior */}
                <polygon
                  points="0,250 200,124 400,250"
                  fill="url(#env-bottom)"
                  stroke="rgba(241,106,131,0.22)"
                  strokeWidth="1"
                />
              </svg>

              {/* Texto sutil na frente do envelope */}
              <div className="absolute inset-x-0 bottom-4 flex flex-col items-center justify-end px-4 text-center sm:bottom-5">
                <span className="font-serif text-sm italic tracking-wide text-[var(--color-text-secondary)] sm:text-base">
                  {personalizacao.nomeDela.trim()
                    ? `Para ${personalizacao.nomeDela.trim()}`
                    : 'Toque para abrir sua carta'}
                </span>
              </div>
            </div>

            {/* 4. Aba superior articulada em 3D */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                rotateX: isOpening ? 180 : 0,
                zIndex: isOpening ? 10 : 40,
              }}
              transition={{
                rotateX: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
                zIndex: { delay: isOpening ? 0.2 : 0 },
              }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[132px] sm:h-[154px]"
            >
              <svg
                viewBox="0 0 400 155"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]"
              >
                <defs>
                  <linearGradient id="env-flap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B1727" />
                    <stop offset="100%" stopColor="#26101B" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,12 Q0,0 12,0 L388,0 Q400,0 400,12 L200,142 Z"
                  fill="url(#env-flap)"
                  stroke="rgba(241,106,131,0.28)"
                  strokeWidth="1.2"
                />
              </svg>
            </motion.div>

            {/* 5. Selo de lacre com coração brilhante centralizado exatamente na ponta da aba */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[55%] z-50 -translate-x-1/2 -translate-y-1/2"
            >
              <motion.div
                initial={false}
                animate={{
                  scale: isOpening ? 1.25 : 1,
                  opacity: isOpening ? 0 : 1,
                }}
                transition={{ duration: 0.25 }}
                className="cta-halo-ring flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-rose-glow)]/65 bg-gradient-to-br from-[var(--color-red-dark)] to-[var(--color-red-primary)] shadow-[0_0_34px_rgba(241,106,131,0.52)] transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16"
              >
                <Heart
                  className="h-6 w-6 text-[var(--color-text-primary)] sm:h-7 sm:w-7"
                  strokeWidth={1.6}
                  fill="rgba(248, 233, 237, 0.25)"
                />
              </motion.div>
            </div>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
