import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CalendarPlus } from 'lucide-react';
import {
  buildWhatsAppUrl,
  PODIATRY_SERVICES,
  SERVICE_CATEGORIES,
  type PodiatryService,
  type ServiceCategory,
} from '../data/clinicData';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export default function ServicesSection({
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('todos');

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
      className="w-full bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#0E7490]">
              Especialidades de Podología Nelly
            </p>
            <h2
              id="titulo-servicios"
              className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              Tratamientos podológicos clínicos diseñados para aliviar y prevenir
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              Cada procedimiento se realiza con instrumental esterilizado, protocolos
              actualizados y diagnóstico previo sin costo para cuidar la salud integral de tus
              pies.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="group"
            aria-label="Filtrar servicios por categoría"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#f6fafb] p-1.5 border border-[#dce8ee]"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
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

        {/* Asymmetric Bento Service Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-colors duration-150 ${
                  isHighlighted
                    ? 'border-[#0E7490]/35 bg-[#f6fafb] lg:col-span-2'
                    : 'border-[#dce8ee] bg-white hover:border-[#0E7490]/45'
                }`}
              >
                <div>
                  {/* Clean unboxed metadata row — Zero-Pill Discipline */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 tabular-nums">
                    <span className="text-[#C2185B]">{service.index}.</span>
                    <span>{service.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>Sesión aprox. {service.duration}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-slate-700">
                    {service.summary}
                  </p>

                  <p className="mt-4 text-sm font-medium text-[#0E7490]">
                    {service.benefit}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#dce8ee] pt-5">
                  <button
                    type="button"
                    onClick={() => handleBookClick(service)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#C2185B] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9D174D] whitespace-nowrap"
                  >
                    <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Agendar cita</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(service.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 px-2 text-sm font-semibold text-[#0E7490] underline-offset-4 hover:text-[#155E75] hover:underline whitespace-nowrap"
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
    </section>
  );
}
