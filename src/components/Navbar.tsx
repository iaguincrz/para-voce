import { Pause, Play } from 'lucide-react';
import { personalizacao } from '../personalizacao';

interface NavbarProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
}

const navLinks = [
  { href: '#tempo', label: 'Tempo' },
  { href: '#carta', label: 'Carta' },
  { href: '#galeria', label: 'Memórias' },
  { href: '#musica', label: 'Música' },
];

export function Navbar({ isPlaying, onToggleMusic }: NavbarProps) {
  const brandTitle =
    personalizacao.nomeDela.trim() !== ''
      ? `Para ${personalizacao.nomeDela.trim()}`
      : 'Para Você';

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]/88 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr]">
        {/* Zona 1: Marca tipográfica única */}
        <a
          href="#topo"
          className="shrink-0 justify-self-start whitespace-nowrap font-serif text-xl font-medium tracking-tight text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-rose-glow)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-rose-glow)]"
        >
          {brandTitle}
        </a>

        {/* Zona 2: Links limpos de navegação perfeitamente centralizados no desktop */}
        <nav
          aria-label="Seções do presente"
          className="hidden items-center justify-center gap-6 justify-self-center text-sm text-[var(--color-text-secondary)] md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap py-1 transition-colors duration-200 hover:text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-rose-glow)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação única de controle da música */}
        <div className="flex shrink-0 items-center justify-self-end">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isPlaying ? 'Pausar música' : 'Tocar música'}
            className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-rose-glow)] sm:text-sm ${
              isPlaying
                ? 'border-[var(--color-rose-glow)]/55 bg-[var(--color-card)] text-[var(--color-rose-glow)] shadow-[0_0_18px_rgba(241,106,131,0.22)]'
                : 'cta-halo-ring border-[var(--color-border)] bg-[var(--color-card)]/85 text-[var(--color-text-primary)] shadow-[0_0_20px_rgba(197,43,74,0.22)] hover:border-[var(--color-rose-glow)]/65 hover:text-[var(--color-rose-glow)]'
            }`}
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Play className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>{isPlaying ? 'Pausar som' : 'Ouvir música'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
