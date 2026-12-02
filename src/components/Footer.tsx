import { HelpCircle, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC_INFO } from '../data/clinicData';
import { BrandLogoMark } from './Navbar';

interface FooterProps {
  onOpenChatbot: () => void;
}

export default function Footer({ onOpenChatbot }: FooterProps) {
  return (
    <footer className="w-full border-t border-[#dce8ee] bg-slate-950 text-slate-200">
      {/* Inline Chatbot & Quick Help Callout Strip */}
      <div className="border-b border-slate-800 bg-slate-900">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-white">
              ¿Tienes alguna consulta sobre tratamientos, precios o tu primera visita?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Usa nuestro asistente virtual de preguntas frecuentes para obtener respuestas al
              instante o escríbenos directo por WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenChatbot}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#C2185B] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#9D174D] whitespace-nowrap"
            >
              <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Abrir asistente de preguntas</span>
            </button>
            <a
              href={buildWhatsAppUrl(
                'Hola Podología Nelly, quisiera hacer una consulta antes de agendar mi cita.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-cyan-400 hover:bg-slate-700 whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">WhatsApp {CLINIC_INFO.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-7 sm:gap-10 px-4 py-10 sm:py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <a
            href="#inicio"
            aria-label={CLINIC_INFO.brandName}
            className="inline-flex items-center"
          >
            <BrandLogoMark variant="dark" />
          </a>
          <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">
            {CLINIC_INFO.tagline}. Especialistas en podología clínica, láser para hongos,
            extracción de uñeros y cuidado integral de pie diabético en Santa Anita.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 md:contents">
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-white">Navegación</h3>
            <ul className="mt-2.5 sm:mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#servicios" className="text-slate-300 hover:text-white hover:underline">
                  Servicios podológicos
                </a>
              </li>
              <li>
                <a href="#consultorio" className="text-slate-300 hover:text-white hover:underline">
                  Nuestro consultorio
                </a>
              </li>
              <li>
                <a href="#citas" className="text-slate-300 hover:text-white hover:underline">
                  Citas online
                </a>
              </li>
              <li>
                <a href="#ubicacion" className="text-slate-300 hover:text-white hover:underline">
                  Ubicación y horarios
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs sm:text-sm font-bold text-white">Contacto y dirección</h3>
            <ul className="mt-2.5 sm:mt-3 space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-slate-300 tabular-nums">
              <li>{CLINIC_INFO.address}</li>
              <li>{CLINIC_INFO.scheduleWeekdays}</li>
              <li>WhatsApp: {CLINIC_INFO.whatsappDisplay}</li>
              <li>Fijo: {CLINIC_INFO.landlineDisplay}</li>
              <li>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-cyan-300 underline-offset-4 hover:text-cyan-200 hover:underline"
                >
                  Abrir en Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Quiet Bottom Copyright Bar — Extra bottom padding on mobile so floating buttons never cover content */}
      <div className="border-t border-slate-800 pb-20 sm:pb-0">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-1.5 px-4 py-5 sm:py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.brandName} — {CLINIC_INFO.tagline}. Todos
            los derechos reservados.
          </p>
          <p>{CLINIC_INFO.district}</p>
        </div>
      </div>
    </footer>
  );
}
