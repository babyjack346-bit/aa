import React, { useState } from 'react';
import { Home, Menu, X } from 'lucide-react';
import { BiluLogoBadge, PawIcon } from './BiluBrand';

interface HeaderProps {
  onScheduleClick: () => void;
}

const NAV_LINKS = [
  { label: 'Sobre Nós', href: '#sobre' },
  { label: 'Nossos Serviços', href: '#servicos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#agendar' },
];

export function Header({ onScheduleClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onScheduleClick();
  };

  return (
    <header className="sticky top-0 z-50 bg-[#04142E]/95 backdrop-blur-md border-b border-[#00B8F0]/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Badge */}
        <a
          href="#inicio"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E] rounded-full"
          aria-label="Início — Bilu Bilu"
        >
          <BiluLogoBadge size="sm" />
          <span className="font-display font-extrabold italic text-xl tracking-tight text-white">
            Bilu <span className="text-[#FFD21E]">Bilu</span>
          </span>
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/90"
          aria-label="Navegação principal"
        >
          <a
            href="#inicio"
            aria-label="Início"
            className="text-[#FFD21E] hover:text-[#FFE04F] transition-colors shrink-0 p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
          >
            <Home className="w-4 h-4" />
          </a>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#FFD21E] transition-colors whitespace-nowrap shrink-0 py-1 relative after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#FFD21E] after:transition-all hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex items-center gap-2 bg-[#FFD21E] hover:bg-[#FFE04F] text-[#04142E] font-display font-extrabold text-sm px-5 py-2.5 rounded-full shadow-md transition-transform active:scale-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <PawIcon className="w-4 h-4" />
            <span>Venha nos visitar!</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:text-[#FFD21E] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#030E21] border-t border-[#00B8F0]/20 px-4 pt-3 pb-5 space-y-2 shadow-2xl">
          <a
            href="#inicio"
            onClick={handleNavClick}
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-[#FFD21E] hover:bg-white/5"
          >
            <Home className="w-4 h-4" />
            <span>Início</span>
          </a>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-white hover:text-[#FFD21E] hover:bg-white/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleCtaClick}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-[#FFD21E] hover:bg-[#FFE04F] text-[#04142E] font-display font-extrabold text-sm px-5 py-3 rounded-full cursor-pointer"
          >
            <PawIcon className="w-4 h-4" />
            <span>Venha nos visitar!</span>
          </button>
        </div>
      )}
    </header>
  );
}
