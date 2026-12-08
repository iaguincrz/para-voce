import { Expand } from 'lucide-react';
import { FotoGaleria, personalizacao } from '../personalizacao';
import { ResilientImage } from './ResilientImage';

interface PhotoGallerySectionProps {
  onSelectPhoto: (index: number) => void;
  isPaused?: boolean;
}

export function PhotoGallerySection({
  onSelectPhoto,
}: PhotoGallerySectionProps) {
  const fotos = personalizacao.galeria.fotos;
  const isSinglePhoto = fotos.length === 1;
  // Duas repetições por metade garantem fluxo contínuo sem cortes até em telas ultrawide
  const sequence = [...fotos, ...fotos];

  const renderCard = (
    foto: FotoGaleria,
    originalIndex: number,
    keyPrefix: string,
    isDuplicate: boolean,
    single = false
  ) => (
    <figure
      key={`${keyPrefix}-${foto.id}`}
      aria-hidden={isDuplicate ? true : undefined}
      className={`${
        single ? 'w-[280px] sm:w-[330px]' : 'w-[255px] sm:w-[310px]'
      } shrink-0 overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-[0_20px_55px_rgba(0,0,0,0.55)] transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[var(--color-rose-glow)]/60`}
    >
      <button
        type="button"
        onClick={() => onSelectPhoto(originalIndex)}
        tabIndex={isDuplicate ? -1 : 0}
        aria-label={
          isDuplicate
            ? undefined
            : `Ampliar foto em tela cheia: ${foto.legenda}`
        }
        className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-rose-glow)]"
      >
        {foto.enquadramento === 'contain' ? (
          <div
            className={`relative flex w-full items-center justify-center overflow-hidden bg-[var(--color-bg-secondary)] p-3 sm:p-4 ${
              single ? 'h-[390px] sm:h-[450px]' : 'h-[350px] sm:h-[405px]'
            }`}
          >
            <ResilientImage
              src={foto.url}
              alt={foto.alt}
              fallbackTitle={foto.legenda}
              className="h-full w-full rounded-xl object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />

            <span
              aria-hidden="true"
              className="cta-halo-ring absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-rose-glow)]/45 bg-[var(--color-bg-primary)]/80 text-[var(--color-rose-glow)] shadow-[0_0_18px_rgba(241,106,131,0.28)] backdrop-blur-sm transition-transform duration-200 group-hover:scale-105"
            >
              <Expand className="h-4 w-4" />
            </span>
          </div>
        ) : (
          <div
            className={`relative w-full overflow-hidden ${
              single ? 'h-[390px] sm:h-[450px]' : 'h-[350px] sm:h-[405px]'
            }`}
          >
            <ResilientImage
              src={foto.url}
              alt={foto.alt}
              fallbackTitle={foto.legenda}
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />

            <span
              aria-hidden="true"
              className="cta-halo-ring absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-rose-glow)]/45 bg-[var(--color-bg-primary)]/75 text-[var(--color-rose-glow)] shadow-[0_0_18px_rgba(241,106,131,0.28)] backdrop-blur-sm transition-transform duration-200 group-hover:scale-105"
            >
              <Expand className="h-4 w-4" />
            </span>
          </div>
        )}
      </button>
    </figure>
  );

  return (
    <section
      id="galeria"
      className="scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] overflow-x-clip py-16 sm:py-24"
      aria-labelledby="galeria-titulo"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-2 text-xs font-medium tracking-[0.18em] text-[var(--color-rose-glow)]">
            Galeria de memórias
          </p>
          <h2
            id="galeria-titulo"
            className="text-balance font-serif text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl md:text-5xl"
          >
            {personalizacao.galeria.tituloSecao}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            {personalizacao.galeria.subtitulo}
          </p>
        </div>
      </div>

      {isSinglePhoto ? (
        <div className="flex justify-center px-4 py-2">
          {renderCard(fotos[0], 0, 'single', false, true)}
        </div>
      ) : (
        /* Faixa contínua infinita sem barra de rolagem e sem interrupções */
        <div
          aria-roledescription="carousel"
          aria-label="Carrossel contínuo da galeria de memórias"
          className="relative w-full overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
        >
          <div className="animate-infinite-marquee flex w-max">
            {/* Metade 1 */}
            <div className="flex shrink-0 items-stretch gap-5 pr-5 sm:gap-7 sm:pr-7">
              {sequence.map((foto, idx) => {
                const originalIndex = idx % fotos.length;
                return renderCard(
                  foto,
                  originalIndex,
                  `h1-${idx}`,
                  idx >= fotos.length
                );
              })}
            </div>

            {/* Metade 2 (espelho idêntico para loop infinito sem emenda) */}
            <div className="flex shrink-0 items-stretch gap-5 pr-5 sm:gap-7 sm:pr-7">
              {sequence.map((foto, idx) => {
                const originalIndex = idx % fotos.length;
                return renderCard(foto, originalIndex, `h2-${idx}`, true);
              })}
            </div>
          </div>
        </div>
      )}

      <p className="mt-4 px-4 text-center text-xs text-[var(--color-text-secondary)]/70">
        {isSinglePhoto
          ? 'Toque na foto para ampliar em tela cheia'
          : 'Toque em qualquer foto para ampliar em tela cheia'}
      </p>
    </section>
  );
}
