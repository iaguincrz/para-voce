import { motion, useReducedMotion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

export type ChocolateBoxStage = 'closed' | 'wobbling' | 'opened';

interface ChocolateBox3DProps {
  stage: ChocolateBoxStage;
  onClick?: () => void;
}

const BURST_PARTICLES = [
  { id: 1, x: -92, y: -96, delay: 0.02, size: 14, type: 'heart' as const, color: '#F16A83' },
  { id: 2, x: 88, y: -102, delay: 0.05, size: 13, type: 'heart' as const, color: '#C52B4A' },
  { id: 3, x: -58, y: -128, delay: 0.08, size: 10, type: 'spark' as const, color: '#E2B874' },
  { id: 4, x: 54, y: -124, delay: 0.04, size: 11, type: 'spark' as const, color: '#F16A83' },
  { id: 5, x: -115, y: -42, delay: 0.1, size: 11, type: 'heart' as const, color: '#F16A83' },
  { id: 6, x: 116, y: -48, delay: 0.12, size: 12, type: 'heart' as const, color: '#F8E9ED' },
  { id: 7, x: -24, y: -142, delay: 0.06, size: 15, type: 'heart' as const, color: '#C52B4A' },
  { id: 8, x: 26, y: -138, delay: 0.11, size: 9, type: 'spark' as const, color: '#E2B874' },
  { id: 9, x: -76, y: -64, delay: 0.14, size: 7, type: 'dot' as const, color: '#E2B874' },
  { id: 10, x: 78, y: -68, delay: 0.09, size: 7, type: 'dot' as const, color: '#F16A83' },
  { id: 11, x: 0, y: -150, delay: 0.03, size: 12, type: 'spark' as const, color: '#F8E9ED' },
  { id: 12, x: -100, y: -12, delay: 0.15, size: 6, type: 'dot' as const, color: '#F16A83' },
  { id: 13, x: 102, y: -18, delay: 0.13, size: 6, type: 'dot' as const, color: '#E2B874' },
  { id: 14, x: -40, y: -98, delay: 0.07, size: 10, type: 'heart' as const, color: '#F16A83' },
  { id: 15, x: 42, y: -94, delay: 0.16, size: 10, type: 'heart' as const, color: '#C52B4A' },
];

const AMBIENT_SPARKLES = [
  { top: '12%', left: '10%', delay: '0s', size: 10, color: '#F16A83' },
  { top: '20%', right: '8%', delay: '0.8s', size: 12, color: '#E2B874' },
  { top: '62%', left: '6%', delay: '1.4s', size: 8, color: '#E2B874' },
  { top: '68%', right: '11%', delay: '0.4s', size: 9, color: '#F16A83' },
];

export function ChocolateBox3D({ stage, onClick }: ChocolateBox3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const isOpened = stage === 'opened';
  const isWobbling = stage === 'wobbling';

  return (
    <div
      className="relative mx-auto flex h-[250px] w-[280px] select-none items-end justify-center pb-5 sm:h-[280px] sm:w-[320px]"
      style={{ perspective: '1000px' }}
    >
      {/* Brilho suave vermelho/rosa atrás da caixa */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl transition-all duration-700 sm:h-60 sm:w-60 ${
          isOpened
            ? 'scale-110 bg-[radial-gradient(circle,rgba(241,106,131,0.34)_0%,rgba(197,43,74,0.22)_48%,transparent_75%)]'
            : 'bg-[radial-gradient(circle,rgba(197,43,74,0.26)_0%,rgba(241,106,131,0.14)_50%,transparent_75%)]'
        }`}
      />

      {/* Pequenos brilhos dourados e partículas suaves ao redor */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {AMBIENT_SPARKLES.map((s, idx) => (
          <Sparkles
            key={idx}
            className="animate-choco-sparkle absolute opacity-80"
            style={{
              top: s.top,
              left: s.left,
              right: s.right,
              width: s.size,
              height: s.size,
              color: s.color,
              animationDelay: s.delay,
            }}
            strokeWidth={1.6}
          />
        ))}
        <span
          className="animate-choco-sparkle absolute left-[22%] top-[28%] h-1.5 w-1.5 rounded-full bg-[var(--color-gold-detail)]/80"
          style={{ animationDelay: '0.5s' }}
        />
        <span
          className="animate-choco-sparkle absolute right-[20%] top-[34%] h-1.5 w-1.5 rounded-full bg-[var(--color-rose-glow)]/85"
          style={{ animationDelay: '1.1s' }}
        />
        <span
          className="animate-choco-sparkle absolute bottom-[22%] left-[18%] h-1 w-1 rounded-full bg-[var(--color-gold-detail)]/80"
          style={{ animationDelay: '1.6s' }}
        />
      </div>

      {/* Partículas e corações que surgem na abertura */}
      {isOpened && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[48%] z-40"
        >
          {BURST_PARTICLES.map((p) => (
            <motion.div
              key={p.id}
              initial={{ x: 0, y: 12, scale: 0.2, opacity: 0 }}
              animate={{
                x: p.x,
                y: p.y,
                scale: [0.3, 1.15, 0.85],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 1.45,
                delay: p.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              {p.type === 'heart' ? (
                <Heart
                  style={{ width: p.size, height: p.size, color: p.color }}
                  fill="currentColor"
                />
              ) : p.type === 'spark' ? (
                <Sparkles
                  style={{ width: p.size, height: p.size, color: p.color }}
                  strokeWidth={2}
                />
              ) : (
                <span
                  className="block rounded-full"
                  style={{
                    width: p.size,
                    height: p.size,
                    backgroundColor: p.color,
                    boxShadow: `0 0 8px ${p.color}`,
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Sombra projetada da caixa */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-1/2 h-7 w-48 -translate-x-1/2 rounded-full bg-black/75 blur-md sm:w-56"
      />

      {/* Conjunto da caixa 3D em embalagem vermelho vinho, fita vermelha e detalhes dourados */}
      <button
        type="button"
        onClick={onClick}
        disabled={stage !== 'closed'}
        aria-label={
          isOpened
            ? 'Caixa de presente de chocolate aberta com um chocolate amargo em formato de coração'
            : 'Abrir caixa de presente de chocolate'
        }
        className={`group relative flex h-[155px] w-[196px] flex-col items-center justify-end focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[var(--color-rose-glow)] sm:h-[172px] sm:w-[224px] ${
          stage === 'closed' ? 'cursor-pointer' : 'cursor-default'
        } ${isWobbling ? 'animate-choco-wobble' : ''}`}
      >
        {/* Tampa 3D articulada */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={
            isOpened
              ? {
                  y: prefersReducedMotion ? -62 : -76,
                  x: prefersReducedMotion ? 0 : 12,
                  rotateX: prefersReducedMotion ? 0 : 48,
                  rotateZ: prefersReducedMotion ? 0 : 12,
                  scale: 0.94,
                  opacity: 0.88,
                }
              : {
                  y: 0,
                  x: 0,
                  rotateX: 0,
                  rotateZ: 0,
                  scale: 1,
                  opacity: 1,
                }
          }
          transition={{
            duration: 0.72,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            transformOrigin: 'top center',
            zIndex: isOpened ? 10 : 40,
          }}
          className="pointer-events-none absolute -top-2 inset-x-[-10px] h-[54px] sm:-top-2.5 sm:inset-x-[-12px] sm:h-[60px]"
        >
          {/* Face superior em perspectiva 3D da tampa vermelho vinho */}
          <div
            className="mx-auto h-4 w-[95%] rounded-t-xl border-x border-t border-[var(--color-gold-detail)]/45 bg-gradient-to-b from-[#8A1D3A] to-[#651329]"
            style={{
              transform: 'perspective(400px) rotateX(28deg)',
              transformOrigin: 'bottom center',
            }}
          >
            {/* Fita vermelha atravessando o topo da tampa */}
            <div className="mx-auto h-full w-7 border-x border-[var(--color-gold-detail)]/50 bg-gradient-to-r from-[#A5203E] via-[#C52B4A] to-[#A5203E]" />
          </div>

          {/* Frente da tampa vermelho vinho com filete dourado */}
          <div className="relative -mt-1 flex h-[42px] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--color-gold-detail)]/45 bg-gradient-to-b from-[#7D1833] via-[#5B1125] to-[#3B0C19] shadow-[0_14px_26px_rgba(0,0,0,0.68)] sm:h-[46px]">
            {/* Filete dourado superior */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold-detail)]/80 to-transparent" />
            {/* Filete dourado inferior sutil */}
            <div className="pointer-events-none absolute inset-x-3 bottom-1 h-px bg-gradient-to-r from-transparent via-[var(--color-gold-detail)]/35 to-transparent" />
            {/* Fita vermelha horizontal */}
            <div className="pointer-events-none absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 border-y border-[var(--color-gold-detail)]/35 bg-gradient-to-r from-[#9E1F3C] via-[#C52B4A] to-[#9E1F3C]" />
            {/* Fita vermelha vertical central da tampa */}
            <div className="relative h-full w-7 border-x border-[var(--color-gold-detail)]/55 bg-gradient-to-b from-[#F16A83] via-[#C52B4A] to-[#8F1936] shadow-inner sm:w-8" />
          </div>

          {/* Laço vermelho elegante com toque dourado no centro */}
          <div className="absolute -top-6 left-1/2 flex -translate-x-1/2 items-end justify-center sm:-top-7">
            {/* Alça esquerda do laço */}
            <div className="-mr-1.5 h-6 w-8 -rotate-[18deg] rounded-[50%_50%_15%_50%] border border-[var(--color-gold-detail)]/55 bg-gradient-to-br from-[#F16A83] via-[#C52B4A] to-[#7D1833] shadow-[0_4px_12px_rgba(0,0,0,0.48)] sm:h-7 sm:w-9" />
            {/* Nó central do laço com brilho dourado */}
            <div className="z-10 h-4 w-4 rounded-full border border-[var(--color-gold-detail)]/75 bg-gradient-to-b from-[#F16A83] via-[#C52B4A] to-[#7D1833] shadow-md sm:h-[18px] sm:w-[18px]" />
            {/* Alça direita do laço */}
            <div className="-ml-1.5 h-6 w-8 rotate-[18deg] rounded-[50%_50%_50%_15%] border border-[var(--color-gold-detail)]/55 bg-gradient-to-bl from-[#F16A83] via-[#C52B4A] to-[#7D1833] shadow-[0_4px_12px_rgba(0,0,0,0.48)] sm:h-7 sm:w-9" />
          </div>
        </motion.div>

        {/* Interior aveludado da caixa */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-2 inset-x-1.5 z-10 flex h-8 items-center justify-center rounded-t-xl border-x border-t border-[var(--color-gold-detail)]/35 bg-gradient-to-b from-[#160A10] to-[#30121F] transition-opacity duration-300 ${
            isOpened ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Chocolate amargo em formato de coração com brilho suave */}
        {isOpened && (
          <motion.div
            aria-hidden="true"
            initial={{ y: 36, scale: 0.45, opacity: 0 }}
            animate={{ y: -38, scale: 1, opacity: 1 }}
            transition={{
              duration: 0.78,
              delay: 0.14,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="pointer-events-none absolute bottom-[62px] left-1/2 z-30 -translate-x-1/2 sm:bottom-[72px]"
          >
            <div className="animate-choco-float relative flex items-center justify-center">
              {/* Halo rosado e dourado suave atrás do chocolate */}
              <div className="absolute h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(241,106,131,0.36),rgba(226,184,116,0.18),transparent_72%)] blur-md" />

              {/* Chocolate amargo artesanal em formato de coração (sem marcas) */}
              <svg
                viewBox="0 0 120 112"
                className="relative h-24 w-24 drop-shadow-[0_14px_24px_rgba(0,0,0,0.68)] sm:h-28 sm:w-28"
              >
                <defs>
                  <linearGradient id="choco-heart-body" x1="15%" y1="10%" x2="85%" y2="95%">
                    <stop offset="0%" stopColor="#4A251D" />
                    <stop offset="32%" stopColor="#321712" />
                    <stop offset="72%" stopColor="#1E0C09" />
                    <stop offset="100%" stopColor="#120605" />
                  </linearGradient>
                  <linearGradient id="choco-heart-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(226,184,116,0.65)" />
                    <stop offset="50%" stopColor="rgba(248,233,237,0.28)" />
                    <stop offset="100%" stopColor="rgba(241,106,131,0.42)" />
                  </linearGradient>
                  <linearGradient id="choco-drizzle" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(226,184,116,0.78)" />
                    <stop offset="50%" stopColor="rgba(241,106,131,0.62)" />
                    <stop offset="100%" stopColor="rgba(226,184,116,0.72)" />
                  </linearGradient>
                </defs>

                {/* Base dourada estilizada sob o chocolate */}
                <ellipse
                  cx="60"
                  cy="98"
                  rx="30"
                  ry="7"
                  fill="rgba(226,184,116,0.22)"
                  stroke="rgba(226,184,116,0.55)"
                  strokeWidth="1"
                />

                {/* Corpo do chocolate amargo */}
                <path
                  d="M60 98 C60 98 14 70 14 38 C14 21 27 10 42 10 C51 10 57 15 60 22 C63 15 69 10 78 10 C93 10 106 21 106 38 C106 70 60 98 60 98 Z"
                  fill="url(#choco-heart-body)"
                  stroke="url(#choco-heart-rim)"
                  strokeWidth="1.6"
                />

                {/* Brilho suave acetinado de chocolate amargo temperado */}
                <path
                  d="M27 36 C27 25 35 19 44 19 C48 19 51 21 53 23"
                  fill="none"
                  stroke="rgba(255,244,240,0.46)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="34" cy="45" r="2.1" fill="rgba(255,244,240,0.36)" />

                {/* Fios finos dourados e rosados de confeitaria */}
                <path
                  d="M32 52 Q48 44 64 52 T90 47"
                  fill="none"
                  stroke="url(#choco-drizzle)"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
                  d="M39 66 Q54 58 70 66 T84 62"
                  fill="none"
                  stroke="url(#choco-drizzle)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>
        )}

        {/* Base 3D vermelho vinho com filete e fita vermelha + detalhes dourados */}
        <div className="relative z-20 h-[116px] w-full overflow-hidden rounded-b-2xl rounded-t-md border border-[var(--color-gold-detail)]/35 bg-gradient-to-b from-[#6C142B] via-[#4A0E1E] to-[#290812] shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:scale-[1.015] sm:h-[126px]">
          {/* Sombreamento lateral para dar volume 3D */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.06)_0%,transparent_18%,transparent_76%,rgba(0,0,0,0.44)_100%)]"
          />

          {/* Detalhe dourado na borda superior da base */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-b from-[var(--color-gold-detail)]/25 to-transparent"
          />

          {/* Filete dourado delicado no rodapé da caixa */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-2 h-px bg-gradient-to-r from-transparent via-[var(--color-gold-detail)]/45 to-transparent"
          />

          {/* Fita vermelha vertical central com borda dourada */}
          <div
            aria-hidden="true"
            className="mx-auto h-full w-7 border-x border-[var(--color-gold-detail)]/50 bg-gradient-to-b from-[#F16A83] via-[#C52B4A] to-[#7D1833] shadow-[0_0_18px_rgba(197,43,74,0.34)] sm:w-8"
          >
            <div className="h-full w-full bg-[linear-gradient(90deg,rgba(255,255,255,0.22)_0%,transparent_45%,rgba(0,0,0,0.18)_100%)]" />
          </div>
        </div>
      </button>
    </div>
  );
}
