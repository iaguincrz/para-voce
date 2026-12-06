import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface LightboxPhoto {
  url: string;
  alt: string;
  legenda: string;
  detalhe?: string;
}

interface PhotoLightboxModalProps {
  photos: LightboxPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function PhotoLightboxModal({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: PhotoLightboxModalProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const current = isOpen && activeIndex !== null ? photos[activeIndex] : null;
  const hasMultiple = photos.length > 1;
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (hasMultiple && e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % photos.length);
      } else if (hasMultiple && e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, activeIndex, hasMultiple, photos.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada da fotografia"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-bg-primary)]/94 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-md sm:p-8"
        >
          {/* Top bar controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mb-3 flex w-full max-w-4xl items-center justify-between"
          >
            <span className="font-mono text-xs tabular-nums text-[var(--color-text-secondary)]">
              {hasMultiple ? `${activeIndex + 1} / ${photos.length}` : ''}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar visualização"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)]/85 text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-rose-glow)]/65 hover:text-[var(--color-rose-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-rose-glow)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Image Frame */}
          <motion.div
            key={current.url}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (!hasMultiple || touchStartXRef.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartXRef.current;
              touchStartXRef.current = null;
              if (Math.abs(dx) > 45) {
                if (dx < 0) {
                  onNavigate((activeIndex + 1) % photos.length);
                } else {
                  onNavigate((activeIndex - 1 + photos.length) % photos.length);
                }
              }
            }}
            className="relative flex max-h-[70dvh] w-full max-w-4xl items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
          >
            <ResilientImage
              src={current.url}
              alt={current.alt}
              fallbackTitle={current.legenda}
              className="max-h-[70dvh] w-full object-contain"
            />

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate((activeIndex - 1 + photos.length) % photos.length)
                  }
                  aria-label="Foto anterior"
                  className="absolute left-3 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-primary)]/80 text-[var(--color-text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--color-rose-glow)]/65 hover:text-[var(--color-rose-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-rose-glow)]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                  aria-label="Próxima foto"
                  className="absolute right-3 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-primary)]/80 text-[var(--color-text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--color-rose-glow)]/65 hover:text-[var(--color-rose-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-rose-glow)]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </motion.div>

          {/* Caption */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-4 max-w-xl text-center"
          >
            <p className="font-serif text-xl italic text-[var(--color-text-primary)] sm:text-2xl">
              {current.legenda}
            </p>
            {current.detalhe && (
              <p className="mt-1 text-xs tracking-wide text-[var(--color-rose-glow)]">
                {current.detalhe}
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
