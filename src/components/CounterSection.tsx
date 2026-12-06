import { useEffect, useMemo, useState } from 'react';
import { CalendarHeart } from 'lucide-react';
import { personalizacao } from '../personalizacao';

interface TimeElapsed {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateElapsed(startDate: Date, now: Date): TimeElapsed {
  const diffMs = Math.max(0, now.getTime() - startDate.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

export function CounterSection() {
  const configuredRaw = personalizacao.dataQueNosConhecemos.trim();
  const [previewDateRaw, setPreviewDateRaw] = useState('');
  const [now, setNow] = useState<Date>(() => new Date());

  const activeDateString = configuredRaw || previewDateRaw;

  const parsedStartDate = useMemo(() => {
    if (!activeDateString) return null;
    // Interpret YYYY-MM-DD in local midnight if no time component is present
    const normalized =
      activeDateString.length === 10
        ? `${activeDateString}T00:00:00`
        : activeDateString;
    const d = new Date(normalized);
    return Number.isNaN(d.getTime()) ? null : d;
  }, [activeDateString]);

  useEffect(() => {
    if (!parsedStartDate) return;
    setNow(new Date());
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(id);
  }, [parsedStartDate]);

  const elapsed = useMemo(() => {
    if (!parsedStartDate) return null;
    return calculateElapsed(parsedStartDate, now);
  }, [parsedStartDate, now]);

  const units = elapsed
    ? [
        { label: elapsed.days === 1 ? 'Dia' : 'Dias', value: elapsed.days },
        { label: elapsed.hours === 1 ? 'Hora' : 'Horas', value: elapsed.hours },
        {
          label: elapsed.minutes === 1 ? 'Minuto' : 'Minutos',
          value: elapsed.minutes,
        },
        {
          label: elapsed.seconds === 1 ? 'Segundo' : 'Segundos',
          value: elapsed.seconds,
        },
      ]
    : [];

  const formattedStartLabel = useMemo(() => {
    if (!parsedStartDate) return '';
    const datePart = parsedStartDate.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    const hasExplicitTime =
      parsedStartDate.getHours() !== 0 || parsedStartDate.getMinutes() !== 0;
    if (!hasExplicitTime) return datePart;
    const timePart = parsedStartDate.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
    return `${datePart} · às ${timePart}`;
  }, [parsedStartDate]);

  return (
    <section
      id="tempo"
      className="scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] px-4 py-12 sm:px-6 sm:py-20"
      aria-labelledby="tempo-titulo"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center sm:mb-12">
          <p className="mb-2 text-xs font-medium tracking-[0.18em] text-[var(--color-rose-glow)]">
            Nosso tempo
          </p>
          <h2
            id="tempo-titulo"
            className="text-balance font-serif text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl md:text-5xl"
          >
            Desde que nossos caminhos se cruzaram...
          </h2>
        </div>

        <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)]/65 p-6 text-center shadow-[0_24px_75px_rgba(0,0,0,0.48)] sm:p-10">
          {parsedStartDate && elapsed ? (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/85 px-4 py-5"
                  >
                    <p className="font-mono text-3xl font-medium tabular-nums text-[var(--color-text-primary)] sm:text-4xl">
                      {String(unit.value).padStart(2, '0')}
                    </p>
                    <p className="mt-1.5 text-xs tracking-wide text-[var(--color-rose-glow)]">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 font-serif text-base italic text-[var(--color-text-secondary)] sm:text-lg">
                Contando cada instante desde {formattedStartLabel}
              </p>

              {!configuredRaw && previewDateRaw && (
                <div className="mt-6 flex flex-col items-center gap-2 border-t border-[var(--color-border)] pt-5 text-xs text-[var(--color-text-secondary)]">
                  <p>
                    Pré-visualização ativa. Para salvar definitivamente, defina{' '}
                    <code className="font-mono text-[var(--color-rose-glow)]">
                      dataQueNosConhecemos
                    </code>{' '}
                    em <code className="font-mono text-[var(--color-rose-glow)]">src/personalizacao.ts</code>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPreviewDateRaw('')}
                    className="min-h-[40px] px-3 text-xs font-medium text-[var(--color-rose-glow)] underline underline-offset-4 hover:text-[var(--color-text-primary)]"
                  >
                    Limpar pré-visualização
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="mx-auto flex max-w-md flex-col items-center py-3">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                <CalendarHeart
                  className="h-5 w-5 text-[var(--color-rose-glow)]"
                  strokeWidth={1.5}
                />
              </div>
              <p className="font-serif text-xl text-[var(--color-text-primary)] sm:text-2xl">
                Defina o dia em que nos conhecemos
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Nenhuma data real foi configurada ainda. Informe a data
                verdadeira na variável{' '}
                <code className="font-mono text-xs text-[var(--color-rose-glow)]">
                  dataQueNosConhecemos
                </code>{' '}
                no arquivo{' '}
                <code className="font-mono text-xs text-[var(--color-rose-glow)]">
                  src/personalizacao.ts
                </code>{' '}
                para que o contador comece a contar cada dia, hora, minuto e segundo.
              </p>

              {/* Optional interactive preview selector without storing fake dates */}
              <div className="mt-6 flex flex-col items-center gap-2">
                <label
                  htmlFor="preview-date-input"
                  className="text-xs text-[var(--color-text-secondary)]"
                >
                  Quer testar como o contador funciona agora?
                </label>
                <input
                  id="preview-date-input"
                  type="date"
                  max={new Date().toISOString().split('T')[0]}
                  value={previewDateRaw}
                  onChange={(e) => setPreviewDateRaw(e.target.value)}
                  className="min-h-[44px] rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-primary)]/85 px-4 py-2 font-mono text-base text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-rose-glow)] sm:text-xs"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
