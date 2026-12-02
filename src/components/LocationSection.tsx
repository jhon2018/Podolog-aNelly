import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC_INFO } from '../data/clinicData';

export default function LocationSection() {
  const prefersReducedMotion = useReducedMotion();
  const [signImageError, setSignImageError] = useState(false);

  return (
    <section
      id="ubicacion"
      aria-labelledby="titulo-ubicacion"
      className="w-full border-t border-[#dce8ee] bg-[#f6fafb] py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3.5 sm:gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold text-[#0E7490]">Ubicación y cómo llegar</p>
            <h2
              id="titulo-ubicacion"
              className="mt-1.5 sm:mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              Encuéntranos en Av. Ruiseñores 504, Santa Anita
            </h2>
            <p className="mt-2 sm:mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
              Consultorio de fácil acceso en Santa Anita, con ingreso directo en primer piso
              pensado para la comodidad de adultos mayores, niños y toda la familia.
            </p>
          </div>

          <a
            href={CLINIC_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] sm:min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0E7490] px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-[#155E75] whitespace-nowrap self-start md:self-auto"
          >
            <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Abrir ruta en Google Maps</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </motion.div>

        <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Map Embed */}
          <div className="overflow-hidden rounded-2xl border border-[#dce8ee] bg-white lg:col-span-7 min-h-[260px] sm:min-h-[380px] flex flex-col">
            <iframe
              title="Mapa de ubicación de Podología Nelly en Av. Ruiseñores 504, Santa Anita"
              src={CLINIC_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[260px] sm:h-[380px] w-full flex-1 border-0 lg:h-full"
            />
          </div>

          {/* Address, Schedule & Storefront Recognition Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#dce8ee] bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="overflow-hidden rounded-xl border border-[#dce8ee] bg-[#edf6f8]">
                {!signImageError ? (
                  <img
                    src="assets/aistudio/image_42b52a38.png"
                    alt="Letrero principal de Podología Nelly en Av. Ruiseñores 504, Santa Anita"
                    referrerPolicy="no-referrer"
                    onError={() => setSignImageError(true)}
                    className="h-44 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-44 items-center justify-center p-4 text-sm font-semibold text-slate-700">
                    Podología Nelly — Av. Ruiseñores 504
                  </div>
                )}
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C2185B]" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-slate-900">Dirección exacta</p>
                    <p className="mt-0.5 text-slate-700">{CLINIC_INFO.address}</p>
                    <p className="text-slate-600">{CLINIC_INFO.district}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-slate-900">Horario habitual</p>
                    <p className="mt-0.5 text-slate-700 tabular-nums">
                      {CLINIC_INFO.scheduleWeekdays}
                    </p>
                    <p className="text-slate-600">{CLINIC_INFO.scheduleSunday}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-slate-900">Contacto directo</p>
                    <p className="mt-0.5 tabular-nums text-slate-700">
                      WhatsApp: {CLINIC_INFO.whatsappDisplay} · Fijo: {CLINIC_INFO.landlineDisplay}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-[#dce8ee] pt-6">
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border-2 border-[#0E7490] px-4 py-2 text-sm font-bold text-[#0E7490] transition-colors hover:bg-[#0E7490] hover:text-white whitespace-nowrap"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ver en Google Maps</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Hola Podología Nelly, necesito indicaciones para llegar a Av. Ruiseñores 504, Santa Anita.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#C2185B] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#9D174D] whitespace-nowrap"
              >
                <span>Pedir indicaciones</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
