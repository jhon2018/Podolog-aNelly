import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const NAV_LINKS = [
  { href: '#servicios', id: 'servicios', label: 'Servicios' },
  { href: '#consultorio', id: 'consultorio', label: 'Consultorio' },
  { href: '#citas', id: 'citas', label: 'Citas Online' },
  { href: '#ubicacion', id: 'ubicacion', label: 'Ubicación' },
];

export function BrandLogoMark({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 ${
          variant === 'dark'
            ? 'rounded-xl bg-white px-3 py-1.5 shadow-sm'
            : ''
        }`}
      >
        <img
          src="assets/aistudio/image_15cb7f4e.png"
          alt={CLINIC_INFO.brandName}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-10 sm:h-12 w-auto object-contain select-none"
        />
      </span>
    );
  }

  return (
    <span className="text-lg font-extrabold tracking-tight text-[#EC5399]">
      {CLINIC_INFO.brandName}
    </span>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('inicio');

  useEffect(() => {
    const sectionIds = ['inicio', ...NAV_LINKS.map((l) => l.id)];

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 12);

      const triggerLine = scrollY + 140;
      let current = 'inicio';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerLine) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-200 border-b-2 border-[#39A9BC]/35 ${
          isScrolled
            ? 'bg-white/98 backdrop-blur-md shadow-[0_4px_20px_-4px_rgba(57,169,188,0.18)]'
            : 'bg-white/95 backdrop-blur-md'
        }`}
      >
        {/* Top Brand Color Accent Line (Turquoise #39A9BC + Rose Pink #EC5399 from official logo) */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#39A9BC] via-[#EC5399] to-[#39A9BC]"
        />

        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#39A9BC] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Saltar al contenido principal
        </a>

        <div className="mx-auto flex h-14 sm:h-[68px] max-w-[1200px] items-center justify-between gap-4 sm:gap-8 px-3.5 sm:px-6 lg:px-8">
          {/* Zone 1: Official Podología Nelly Logo Image (Replaces previous SVG icon and text) */}
          <a
            href="#inicio"
            onClick={() => setMobileOpen(false)}
            aria-label={CLINIC_INFO.brandName}
            className="flex items-center shrink-0 py-1 transition-transform duration-150 hover:scale-[1.02]"
          >
            <BrandLogoMark variant="light" />
          </a>

          {/* Zone 2: 4 concise single-line navigation links harmonized with logo palette */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-700"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`py-1 transition-colors duration-150 underline-offset-8 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'font-extrabold text-[#D81B60] underline decoration-[#39A9BC] decoration-2'
                      : 'text-slate-700 hover:text-[#39A9BC] hover:underline'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="#citas"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[38px] sm:min-h-[42px] items-center justify-center rounded-lg bg-[#D81B60] px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-sm ring-1 ring-[#EC5399]/40 transition-colors duration-150 hover:bg-[#AD1457] whitespace-nowrap shrink-0"
            >
              Agendar cita
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="menu-movil"
              aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#39A9BC]/40 bg-[#f0fafa] text-[#155E75] hover:bg-[#e0f5f7] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            id="menu-movil"
            aria-label="Navegación móvil"
            className="border-t border-[#39A9BC]/30 bg-white px-4 py-3 shadow-lg md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#fdf2f8] font-bold text-[#D81B60]'
                        : 'text-slate-800 hover:bg-[#f0fafa] hover:text-[#39A9BC]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Spacer matching exact fixed header height (60px mobile / 72px sm+) so top content is never hidden */}
      <div className="h-[60px] sm:h-[72px]" aria-hidden="true" />
    </>
  );
}
