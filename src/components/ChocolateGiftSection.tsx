import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Gift,
  Heart,
  MessageCircle,
  Sparkles,
  Ticket,
} from 'lucide-react';
import { personalizacao } from '../personalizacao';
import { ChocolateBox3D, ChocolateBoxStage } from './ChocolateBox3D';

function resolveWhatsAppHref(): string | null {
  const { whatsappUrl, whatsappNumero, whatsappMensagemPadrao } =
    personalizacao.doceSegredo;

  const trimmedUrl = whatsappUrl.trim();
  if (trimmedUrl) {
    if (
      trimmedUrl.startsWith('https://wa.me/') ||
      trimmedUrl.startsWith('https://api.whatsapp.com/') ||
      trimmedUrl.startsWith('whatsapp://')
    ) {
      return trimmedUrl;
    }
  }

  const digits = whatsappNumero.replace(/\D/g, '');
  if (digits.length >= 8) {
    const encoded = encodeURIComponent(whatsappMensagemPadrao);
    return `https://wa.me/${digits}?text=${encoded}`;
  }

  return null;
}

export function ChocolateGiftSection() {
  const prefersReducedMotion = useReducedMotion();
  const [boxStage, setBoxStage] = useState<ChocolateBoxStage>('closed');
  const [visibleParagraphs, setVisibleParagraphs] = useState(0);
  const [showVoucher, setShowVoucher] = useState(false);
  const [redeemed, setRedeemed] = useState(false);
  const [showMissingWhatsAppHint, setShowMissingWhatsAppHint] = useState(false);

  const paragraphs = personalizacao.doceSegredo.mensagemRevelada;
  const whatsappHref = useMemo(() => resolveWhatsAppHref(), []);

  const handleOpenBox = () => {
    if (boxStage !== 'closed') return;

    if (prefersReducedMotion) {
      setBoxStage('opened');
      setVisibleParagraphs(paragraphs.length);
      setShowVoucher(true);
      return;
    }

    setBoxStage('wobbling');

    window.setTimeout(() => {
      setBoxStage('opened');
    }, 440);
  };

  useEffect(() => {
    if (boxStage !== 'opened') return;

    if (prefersReducedMotion) {
      setVisibleParagraphs(paragraphs.length);
      setShowVoucher(true);
      return;
    }

    if (visibleParagraphs < paragraphs.length) {
      const delay = visibleParagraphs === 0 ? 520 : 850;
      const timer = window.setTimeout(() => {
        setVisibleParagraphs((prev) => prev + 1);
      }, delay);
      return () => window.clearTimeout(timer);
    }

    if (!showVoucher) {
      const timer = window.setTimeout(() => {
        setShowVoucher(true);
      }, 650);
      return () => window.clearTimeout(timer);
    }
  }, [
    boxStage,
    visibleParagraphs,
    showVoucher,
    paragraphs.length,
    prefersReducedMotion,
  ]);

  const handleRedeem = () => {
    setRedeemed(true);
  };

  return (
    <section
      id="doce-segredo"
      className="relative overflow-x-clip px-4 pb-10 pt-16 sm:px-6 sm:pb-14 sm:pt-24"
      aria-labelledby="doce-segredo-titulo"
    >
      <div className="mx-auto max-w-3xl text-center">
        {/* Título da seção e chamada acima da caixa */}
        <p className="mb-2 text-xs font-medium tracking-[0.18em] text-[var(--color-rose-glow)]">
          {personalizacao.doceSegredo.tituloSecao}
        </p>
        <h2
          id="doce-segredo-titulo"
          className="text-balance font-serif text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl md:text-5xl"
        >
          {personalizacao.doceSegredo.chamadaAcima}
        </h2>

        {/* Palco principal da caixa de chocolate 3D */}
        <div className="mt-8 rounded-3xl border border-[var(--color-border)] bg-gradient-to-b from-[var(--color-card)]/75 to-[var(--color-bg-secondary)]/90 px-5 py-9 shadow-[0_24px_80px_rgba(0,0,0,0.5)] sm:mt-10 sm:px-10 sm:py-12">
          <ChocolateBox3D stage={boxStage} onClick={handleOpenBox} />

          {/* Chamada abaixo e botão inicial antes da abertura */}
          <AnimatePresence mode="wait">
            {boxStage !== 'opened' ? (
              <motion.div
                key="closed-prompt"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="mt-4 flex flex-col items-center"
              >
                <p className="max-w-md text-pretty text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  {personalizacao.doceSegredo.chamadaAbaixo}
                </p>

                <button
                  type="button"
                  onClick={handleOpenBox}
                  disabled={boxStage !== 'closed'}
                  className="cta-shimmer cta-soft-pulse mt-6 inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--color-rose-glow)]/50 bg-gradient-to-r from-[var(--color-red-dark)] to-[var(--color-red-primary)] px-7 py-3 text-sm font-semibold text-[var(--color-text-primary)] shadow-[0_0_34px_rgba(197,43,74,0.34)] transition-transform duration-200 hover:scale-[1.02] hover:shadow-[0_0_46px_rgba(241,106,131,0.48)] active:scale-[0.98] disabled:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-rose-glow)] sm:text-base"
                >
                  <Gift className="h-4 w-4 shrink-0" />
                  <span>{personalizacao.doceSegredo.textoBotaoAbrir}</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="opened-message"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="mx-auto mt-4 max-w-xl"
              >
                {/* Mensagem revelada gradualmente */}
                <div className="space-y-4 font-serif text-xl leading-relaxed text-[var(--color-text-primary)]/95 sm:text-2xl">
                  {paragraphs.slice(0, visibleParagraphs).map((linha, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className={
                        idx === paragraphs.length - 1
                          ? 'pt-1 italic text-[var(--color-rose-glow)]'
                          : undefined
                      }
                    >
                      {linha}
                    </motion.p>
                  ))}
                </div>

                {/* Cartão elegante do Vale-chocolate */}
                <AnimatePresence>
                  {showVoucher && (
                    <motion.div
                      initial={{ opacity: 0, y: 18, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="relative mt-9 overflow-hidden rounded-3xl border border-[var(--color-border)] bg-gradient-to-br from-[#3B1524] via-[var(--color-card)] to-[var(--color-bg-secondary)] p-6 text-center shadow-[0_20px_60px_rgba(197,43,74,0.2)] sm:p-8"
                    >
                      {/* Linha pontilhada dourada/rosada discreta de vale/cupom */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-3 rounded-2xl border border-dashed border-[var(--color-gold-detail)]/35"
                      />

                      <div className="relative z-10 flex flex-col items-center">
                        <Ticket
                          className="mb-3 h-5 w-5 text-[var(--color-gold-detail)]"
                          strokeWidth={1.6}
                        />

                        <h3 className="text-balance font-serif text-2xl font-medium tracking-[0.06em] text-[var(--color-text-primary)] sm:text-3xl">
                          {personalizacao.doceSegredo.vale.titulo}
                        </h3>

                        <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                          {personalizacao.doceSegredo.vale.descricao}
                        </p>

                        {!redeemed ? (
                          <button
                            type="button"
                            onClick={handleRedeem}
                            className="cta-shimmer cta-soft-pulse mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[var(--color-rose-glow)]/50 bg-gradient-to-r from-[var(--color-red-dark)] to-[var(--color-red-primary)] px-7 py-3 text-sm font-semibold text-[var(--color-text-primary)] shadow-[0_0_32px_rgba(197,43,74,0.34)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-rose-glow)] sm:text-base"
                          >
                            <Heart className="h-4 w-4 shrink-0" fill="currentColor" />
                            <span>
                              {
                                personalizacao.doceSegredo.vale
                                  .textoBotaoResgatar
                              }
                            </span>
                          </button>
                        ) : (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.94, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{
                              duration: 0.5,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="mt-6 flex w-full flex-col items-center"
                          >
                            {/* Animação de confirmação */}
                            <div className="relative mb-3 flex items-center justify-center">
                              {!prefersReducedMotion && (
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0"
                                >
                                  {[
                                    { x: -34, y: -22, delay: 0.05 },
                                    { x: 34, y: -24, delay: 0.1 },
                                    { x: -20, y: -36, delay: 0.14 },
                                    { x: 22, y: -34, delay: 0.18 },
                                  ].map((item, idx) => (
                                    <motion.div
                                      key={idx}
                                      initial={{ x: 0, y: 0, scale: 0.3, opacity: 0 }}
                                      animate={{
                                        x: item.x,
                                        y: item.y,
                                        scale: [0.4, 1, 0.7],
                                        opacity: [0, 1, 0],
                                      }}
                                      transition={{
                                        duration: 0.95,
                                        delay: item.delay,
                                        ease: [0.16, 1, 0.3, 1],
                                      }}
                                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[var(--color-rose-glow)]"
                                    >
                                      <Heart className="h-3.5 w-3.5" fill="currentColor" />
                                    </motion.div>
                                  ))}
                                </div>
                              )}
                              <motion.div
                                initial={{ scale: 0.4, opacity: 0 }}
                                animate={{ scale: [0.4, 1.15, 1], opacity: 1 }}
                                transition={{ duration: 0.55 }}
                                className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-rose-glow)]/55 bg-[var(--color-red-primary)]/25 text-[var(--color-rose-glow)] shadow-[0_0_24px_rgba(241,106,131,0.38)]"
                              >
                                <Check className="h-6 w-6" strokeWidth={2.2} />
                              </motion.div>
                            </div>

                            <p className="flex items-center justify-center gap-1.5 font-serif text-xl italic text-[var(--color-rose-glow)] sm:text-2xl">
                              <Sparkles className="h-4 w-4 shrink-0 text-[var(--color-rose-glow)]" />
                              <span>
                                {
                                  personalizacao.doceSegredo.vale
                                    .mensagemConfirmacao
                                }
                              </span>
                            </p>

                            {whatsappHref ? (
                              <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cta-shimmer cta-soft-pulse mt-5 inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--color-rose-glow)]/50 bg-gradient-to-r from-[var(--color-red-dark)] to-[var(--color-red-primary)] px-7 py-3 text-sm font-semibold text-[var(--color-text-primary)] shadow-[0_0_32px_rgba(197,43,74,0.36)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-rose-glow)] sm:text-base"
                              >
                                <MessageCircle className="h-4 w-4 shrink-0" />
                                <span>
                                  {
                                    personalizacao.doceSegredo.vale
                                      .textoBotaoWhatsApp
                                  }
                                </span>
                              </a>
                            ) : (
                              <div className="mt-5 flex flex-col items-center">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setShowMissingWhatsAppHint((prev) => !prev)
                                  }
                                  className="cta-shimmer cta-soft-pulse inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--color-rose-glow)]/50 bg-gradient-to-r from-[var(--color-red-dark)] to-[var(--color-red-primary)] px-7 py-3 text-sm font-semibold text-[var(--color-text-primary)] shadow-[0_0_32px_rgba(197,43,74,0.36)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-rose-glow)] sm:text-base"
                                >
                                  <MessageCircle className="h-4 w-4 shrink-0" />
                                  <span>
                                    {
                                      personalizacao.doceSegredo.vale
                                        .textoBotaoWhatsApp
                                    }
                                  </span>
                                </button>

                                {showMissingWhatsAppHint && (
                                  <p className="mt-3 max-w-sm text-xs leading-relaxed text-[var(--color-text-secondary)]">
                                    Configure{' '}
                                    <code className="font-mono text-[var(--color-rose-glow)]">
                                      whatsappUrl
                                    </code>{' '}
                                    ou{' '}
                                    <code className="font-mono text-[var(--color-rose-glow)]">
                                      whatsappNumero
                                    </code>{' '}
                                    em{' '}
                                    <code className="font-mono text-[var(--color-rose-glow)]">
                                      src/personalizacao.ts
                                    </code>{' '}
                                    para ativar o link direto do seu WhatsApp.
                                  </p>
                                )}
                              </div>
                            )}
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
