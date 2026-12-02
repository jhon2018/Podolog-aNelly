import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CalendarCheck, MessageCircle, Pause, Play } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC_INFO, HERO_SLIDES } from '../data/clinicData';

const SLIDE_INTERVAL_MS = 3000;

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(Boolean(prefersReducedMotion));
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPaused(true);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  const currentSlide = HERO_SLIDES[activeIndex];
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hola Podología Nelly, visité su página web y deseo agendar una consulta gratuita para el cuidado de mis pies.'
  );

  return (
    <section id="inicio" aria-label="Portada principal de Podología Nelly" className="relative w-full">
      {/* Full-Screen 3-Photo Auto-Rotating Hero */}
      <div className="relative flex min-h-[calc(100svh-56px)] sm:min-h-[calc(100svh-68px)] w-full flex-col justify-between overflow-hidden bg-slate-950">
        {/* Background Slideshow Layer */}
        <div className="absolute inset-0" aria-hidden="true">
          <AnimatePresence mode="sync">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: prefersReducedMotion ? 0.01 : 0.75, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: prefersReducedMotion ? 0.01 : 3.2, ease: 'easeOut' },
              }}
              className="absolute inset-0"
            >
              {!failedImages[currentSlide.id] ? (
                <img
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [currentSlide.id]: true }))
                  }
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-slate-900 via-[#0E7490]/60 to-[#9D174D]/50" />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Measured high-contrast dark scrim (> 8:1 white text contrast across all 3 photos) */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-slate-950/30" />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="mb-2.5 sm:mb-4 text-xs font-semibold tracking-wide text-cyan-200 sm:text-base">
              {CLINIC_INFO.tagline} · {CLINIC_INFO.address}
            </p>

            <h1 className="text-[clamp(1.85rem,5.2vw,3.9rem)] font-extrabold leading-[1.1] tracking-tight text-white">
              Deja tus pies en las manos de especialistas
            </h1>

            <p className="mt-4 sm:mt-6 max-w-xl text-sm leading-relaxed text-slate-100 sm:text-lg">
              Podología clínica en Santa Anita para niños, adultos y adultos mayores.
              Tratamiento de hongos con láser, extracción de uñeros, pie diabético y
              evaluación podológica inicial sin costo.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 sm:mt-9 grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] sm:min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#C2185B] px-5 sm:px-7 py-3 text-sm sm:text-base font-bold text-white shadow-lg transition-colors duration-150 hover:bg-[#9D174D] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" aria-hidden="true" />
                <span>Agendar por WhatsApp</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#citas"
                className="inline-flex min-h-[44px] sm:min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border-2 border-white/85 bg-slate-950/45 px-5 sm:px-6 py-2.5 sm:py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white hover:text-slate-950 whitespace-nowrap"
              >
                <CalendarCheck className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" aria-hidden="true" />
                <span>Reservar cita online</span>
              </a>
            </div>

            <p className="mt-4 sm:mt-5 text-xs sm:text-sm font-medium text-slate-200 tabular-nums">
              Atención directa al WhatsApp {CLINIC_INFO.whatsappDisplay} · Teléfono fijo{' '}
              {CLINIC_INFO.landlineDisplay}
            </p>
          </div>
        </div>

        {/* Bottom Slide Controls & WCAG 2.2.2 Pause/Play Bar */}
        <div className="relative z-10 border-t border-white/15 bg-slate-950/60 backdrop-blur-sm">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-2 px-4 py-2.5 sm:py-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-4 text-xs sm:text-sm text-white" aria-live="polite">
              <span className="font-bold tabular-nums text-cyan-200 shrink-0">
                0{activeIndex + 1}/0{HERO_SLIDES.length}
              </span>
              <span aria-hidden="true" className="text-white/40 shrink-0">
                |
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-white">{currentSlide.caption}</p>
                <p className="hidden sm:block text-xs text-slate-200 sm:text-sm">{currentSlide.detail}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Slide Selector Indicators */}
              <div role="group" aria-label="Seleccionar fotografía de portada" className="flex items-center gap-1 sm:gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Ver fotografía ${idx + 1}: ${slide.caption}`}
                      aria-current={isActive ? 'true' : undefined}
                      className="group flex h-9 items-center px-1"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-200 ${
                          isActive
                            ? 'w-7 sm:w-10 bg-white'
                            : 'w-3.5 sm:w-5 bg-white/40 group-hover:bg-white/75'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Accessible Pause/Play Toggle */}
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                className="inline-flex min-h-[34px] sm:min-h-[40px] items-center gap-1.5 rounded-lg border border-white/30 bg-slate-900/75 px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-slate-950 whitespace-nowrap"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reanudar</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden xs:inline">Pausar</span>
                    <span>(3s)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Compact 2x2 Mobile / 4-Col Desktop Claim-to-Proof Trust Strip */}
      <div className="border-b border-[#dce8ee] bg-[#f6fafb]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-px bg-[#dce8ee] lg:grid-cols-4">
          <div className="bg-[#f6fafb] p-3.5 sm:p-5">
            <p className="text-xs sm:text-sm font-bold text-[#C2185B]">Consulta Inicial Gratis</p>
            <p className="mt-1 text-xs sm:text-sm leading-snug text-slate-700">
              Evaluación clínica y presupuesto sin costo.
            </p>
          </div>
          <div className="bg-[#f6fafb] p-3.5 sm:p-5">
            <p className="text-xs sm:text-sm font-bold text-[#0E7490]">Para Toda La Familia</p>
            <p className="mt-1 text-xs sm:text-sm leading-snug text-slate-700">
              Niños, adultos, pie diabético y adulto mayor.
            </p>
          </div>
          <div className="bg-[#f6fafb] p-3.5 sm:p-5">
            <p className="text-xs sm:text-sm font-bold text-slate-900 tabular-nums">
              Av. Ruiseñores 504
            </p>
            <p className="mt-1 text-xs sm:text-sm leading-snug text-slate-700">
              Santa Anita · Lun a Sáb 9am – 8pm.
            </p>
          </div>
          <div className="bg-[#f6fafb] p-3.5 sm:p-5">
            <p className="text-xs sm:text-sm font-bold text-slate-900">Medios de Pago</p>
            <p className="mt-1 text-xs sm:text-sm leading-snug text-slate-700">
              Visa, Mastercard, Yape, Plin y efectivo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
