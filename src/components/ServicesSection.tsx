import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeftRight, ArrowUpRight, CalendarPlus } from 'lucide-react';
import {
  buildWhatsAppUrl,
  PODIATRY_SERVICES,
  SERVICE_CATEGORIES,
  type PodiatryService,
  type ServiceCategory,
} from '../data/clinicData';
import BeforeAfterModal from './BeforeAfterModal';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export default function ServicesSection({
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('todos');
  const [selectedServiceForModal, setSelectedServiceForModal] =
    useState<PodiatryService | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredServices =
    activeCategory === 'todos'
      ? PODIATRY_SERVICES
      : PODIATRY_SERVICES.filter((item) => item.category === activeCategory);

  const handleBookClick = (service: PodiatryService) => {
    onSelectServiceForBooking(service.title);
    const target = document.getElementById('citas');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="servicios"
      aria-labelledby="titulo-servicios"
      className="w-full bg-white py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold text-[#0E7490]">
              Especialidades de Podología Nelly · Haz clic en la foto para ver Antes | Después
            </p>
            <h2
              id="titulo-servicios"
              className="mt-1.5 sm:mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              Tratamientos podológicos clínicos diseñados para aliviar y prevenir
            </h2>
            <p className="mt-2.5 sm:mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
              Toca la fotografía de cualquier servicio para abrir el comparador interactivo con
              la barra <strong className="text-[#C2185B]">|</strong> y observar la evolución del
              trabajo clínico <strong>Antes y Después</strong>.
            </p>
          </div>

          {/* Interactive Category Filter Controls — Compact 2x2 grid on mobile, inline on sm+ */}
          <div
            role="group"
            aria-label="Filtrar servicios por categoría"
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 rounded-xl bg-[#f6fafb] p-1.5 border border-[#dce8ee]"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isSelected}
                  className={`min-h-[38px] sm:min-h-[40px] rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#0E7490] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white hover:text-slate-950'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetric Bento Service Grid with Realistic Human Clinical Thumbnails */}
        <div className="mt-7 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, idx) => {
            const isHighlighted = activeCategory === 'todos' && service.featured;
            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between rounded-2xl border p-4 sm:p-6 transition-colors duration-150 ${
                  isHighlighted
                    ? 'border-[#0E7490]/35 bg-[#f6fafb] lg:col-span-2'
                    : 'border-[#dce8ee] bg-white hover:border-[#0E7490]/45'
                }`}
              >
                <div>
                  {/* Top Row: Clean Metadata + Interactive Human Clinical Photo Thumbnail */}
                  <div className="flex items-start justify-between gap-3.5">
                    <div className="min-w-0 flex-1">
                      {/* Clean unboxed metadata row — Zero-Pill Discipline */}
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-600 tabular-nums">
                        <span className="font-extrabold text-[#C2185B]">{service.index}.</span>
                        <span>{service.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.duration}</span>
                      </div>

                      <h3 className="mt-2 text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                        <button
                          type="button"
                          onClick={() => setSelectedServiceForModal(service)}
                          className="text-left transition-colors hover:text-[#0E7490] focus:outline-none"
                        >
                          {service.title}
                        </button>
                      </h3>
                    </div>

                    {/* Interactive Realistic Human Photo Thumbnail with Split-Bar (|) Preview Cue */}
                    <button
                      type="button"
                      onClick={() => setSelectedServiceForModal(service)}
                      aria-label={`Ver comparativa Antes y Después de ${service.title}`}
                      className="group relative h-20 w-28 sm:h-24 sm:w-36 shrink-0 overflow-hidden rounded-xl border border-[#dce8ee] bg-slate-900 shadow-xs transition-transform duration-150 hover:scale-[1.03]"
                    >
                      {!failedImages[service.id] ? (
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                          }
                          className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                            service.imageFocusClass ?? 'object-center'
                          }`}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#edf6f8] p-2 text-[10px] font-bold text-[#0E7490]">
                          Antes | Después
                        </div>
                      )}

                      {/* Left Half Subtle Before Tint Preview */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-amber-950/25 backdrop-sepia-[.35]"
                      />

                      {/* Center Vertical Split Bar (|) Indicator */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-white/95 shadow-sm"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-1/2 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#C2185B] text-white shadow-md ring-1 ring-white transition-transform duration-150 group-hover:scale-110"
                      >
                        <ArrowLeftRight className="h-3 w-3" />
                      </span>

                      {/* Bottom Caption Bar inside Thumbnail */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 bg-slate-950/80 py-0.5 text-center text-[10px] font-extrabold tracking-tight text-white"
                      >
                        Antes | Después
                      </span>
                    </button>
                  </div>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                    {service.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-medium text-[#0E7490]">
                      {service.benefit}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedServiceForModal(service)}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C2185B] underline-offset-4 hover:text-[#9D174D] hover:underline whitespace-nowrap"
                    >
                      <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Ver Antes | Después</span>
                    </button>
                  </div>
                </div>

                <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#dce8ee] pt-3.5 sm:pt-4">
                  <button
                    type="button"
                    onClick={() => handleBookClick(service)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#C2185B] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9D174D] whitespace-nowrap"
                  >
                    <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Agendar cita</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(service.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 px-1.5 text-xs sm:text-sm font-semibold text-[#0E7490] underline-offset-4 hover:text-[#155E75] hover:underline whitespace-nowrap"
                  >
                    <span>Consultar por WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Before | After Comparison Modal */}
      <BeforeAfterModal
        service={selectedServiceForModal}
        onClose={() => setSelectedServiceForModal(null)}
        onBookService={handleBookClick}
      />
    </section>
  );
}
