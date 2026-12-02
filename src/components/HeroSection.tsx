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
      <div className="relative flex min-h-[calc(100svh-68px)] w-full flex-col justify-between overflow-hidden bg-slate-950">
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
        <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold tracking-wide text-cyan-200 sm:text-base">
              {CLINIC_INFO.tagline} · {CLINIC_INFO.address}
            </p>

            <h1 className="text-[clamp(2.35rem,4.8vw,3.9rem)] font-extrabold leading-[1.08] tracking-tight text-white">
              Deja tus pies en las manos de especialistas
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-100 sm:text-lg">
              Podología clínica en Santa Anita para niños, adultos y adultos mayores.
              Tratamiento de hongos con láser, extracción de uñeros, pie diabético y
              evaluación podológica inicial sin costo.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-lg bg-[#C2185B] px-7 py-3.5 text-base font-bold text-white shadow-lg transition-colors duration-150 hover:bg-[#9D174D] whitespace-nowrap"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Agendar por WhatsApp</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#citas"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border-2 border-white/85 bg-slate-950/45 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white hover:text-slate-950 whitespace-nowrap"
              >
                <CalendarCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Reservar cita online</span>
              </a>
            </div>

            <p className="mt-5 text-sm font-medium text-slate-200 tabular-nums">
              Atención directa al WhatsApp {CLINIC_INFO.whatsappDisplay} · Teléfono fijo{' '}
              {CLINIC_INFO.landlineDisplay}
            </p>
          </div>
        </div>

        {/* Bottom Slide Controls & WCAG 2.2.2 Pause/Play Bar */}
        <div className="relative z-10 border-t border-white/15 bg-slate-950/55 backdrop-blur-sm">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 text-sm text-white" aria-live="polite">
              <span className="font-bold tabular-nums text-cyan-200">
                0{activeIndex + 1} / 0{HERO_SLIDES.length}
              </span>
              <span aria-hidden="true" className="text-white/40">
                |
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-white">{currentSlide.caption}</p>
                <p className="text-xs text-slate-200 sm:text-sm">{currentSlide.detail}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              {/* Slide Selector Indicators */}
              <div role="group" aria-label="Seleccionar fotografía de portada" className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Ver fotografía ${idx + 1}: ${slide.caption}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group flex h-10 items-center px-1`}
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-200 ${
                          isActive
                            ? 'w-10 bg-white'
                            : 'w-5 bg-white/40 group-hover:bg-white/75'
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
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/30 bg-slate-900/75 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-slate-950 whitespace-nowrap"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reanudar</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pausar (3s)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Claim-to-Proof Trust Strip directly below the Hero */}
      <div className="border-b border-[#dce8ee] bg-[#f6fafb]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-[#dce8ee] px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
          <div className="py-5 lg:pr-6">
            <p className="text-sm font-bold text-[#C2185B]">Consulta Inicial Gratis</p>
            <p className="mt-1 text-sm text-slate-700">
              Evaluación clínica detallada y presupuesto transparente sin costo.
            </p>
          </div>
          <div className="py-5 sm:pl-6 lg:px-6">
            <p className="text-sm font-bold text-[#0E7490]">Atención Para Toda La Familia</p>
            <p className="mt-1 text-sm text-slate-700">
              Niños, adultos, deportistas, pie diabético y podología geriátrica.
            </p>
          </div>
          <div className="py-5 lg:px-6">
            <p className="text-sm font-bold text-slate-900 tabular-nums">
              Av. Ruiseñores 504 · Santa Anita
            </p>
            <p className="mt-1 text-sm text-slate-700">
              Lunes a Sábado de 9:00 a.m. a 8:00 p.m. en horario corrido.
            </p>
          </div>
          <div className="py-5 sm:pl-6 lg:pl-6">
            <p className="text-sm font-bold text-slate-900">Medios de Pago Aceptados</p>
            <p className="mt-1 text-sm text-slate-700">
              Visa, Mastercard, Yape, Plin y efectivo al finalizar tu atención.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
