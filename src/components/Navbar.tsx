import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#consultorio', label: 'Consultorio' },
  { href: '#citas', label: 'Citas Online' },
  { href: '#ubicacion', label: 'Ubicación' },
];

export function BrandLogoMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Stylized foot silhouette + botanical leaf inspired by Podología Nelly signage */}
      <path
        d="M11.5 27.5C8.8 27.5 7 25.6 7.5 22.8C8 20.1 9.6 17.5 9.6 14.3C9.6 10.6 12.1 7.8 15.2 7.8C17.8 7.8 19.8 9.6 20.1 12.2C20.4 14.8 18.6 16.9 17.5 19.2C16.5 21.3 16.5 23.6 15.5 25.4C14.6 26.8 13.2 27.5 11.5 27.5Z"
        stroke="#0E7490"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.8 8.2C17.4 5.1 20.1 3.3 23.5 3.5C23.3 6.9 21.1 9.4 17.9 9.6"
        fill="#C2185B"
      />
      <path
        d="M21.2 10.8C23.2 9.4 25.5 9.2 27 10.2C25.8 12.2 23.8 13 21.5 12.4"
        fill="#0E7490"
      />
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#dce8ee]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#0E7490] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido principal
      </a>

      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          <BrandLogoMark />
          <span>{CLINIC_INFO.brandName}</span>
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 text-slate-700 hover:text-[#C2185B] transition-colors duration-150 underline-offset-8 hover:underline whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#citas"
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#C2185B] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-[#9D174D] whitespace-nowrap shrink-0"
          >
            Agendar cita
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="menu-movil"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#dce8ee] text-slate-800 hover:bg-[#f6fafb] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="menu-movil"
          aria-label="Navegación móvil"
          className="border-t border-[#dce8ee] bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 hover:bg-[#f6fafb] hover:text-[#C2185B]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
