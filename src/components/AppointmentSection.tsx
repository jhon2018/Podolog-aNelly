import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLINIC_INFO,
  PODIATRY_SERVICES,
} from '../data/clinicData';

interface AppointmentSectionProps {
  preselectedService: string;
}

interface FormState {
  nombre: string;
  telefono: string;
  servicio: string;
  fecha: string;
  turno: string;
  notas: string;
}

interface FormErrors {
  nombre?: string;
  telefono?: string;
  servicio?: string;
  fecha?: string;
}

const TIME_SLOTS = [
  'Mañana (9:00 a.m. – 1:00 p.m.)',
  'Tarde (1:00 p.m. – 5:00 p.m.)',
  'Noche (5:00 p.m. – 8:00 p.m.)',
];

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function AppointmentSection({
  preselectedService,
}: AppointmentSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const confirmationRef = useRef<HTMLDivElement>(null);
  const todayIso = getTodayIso();

  const [form, setForm] = useState<FormState>({
    nombre: '',
    telefono: '',
    servicio: preselectedService || 'Consulta Podológica Inicial (Gratis)',
    fecha: todayIso,
    turno: TIME_SLOTS[0],
    notas: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, servicio: preselectedService }));
      setPreparedMessage(null);
    }
  }, [preselectedService]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.nombre.trim().length < 2) {
      nextErrors.nombre = 'Ingresa tu nombre completo para registrar la cita.';
    }
    const cleanDigits = values.telefono.replace(/\D/g, '');
    if (cleanDigits.length < 7 || cleanDigits.length > 12) {
      nextErrors.telefono = 'Ingresa un número de celular o teléfono válido (ej. 943574731).';
    }
    if (!values.servicio) {
      nextErrors.servicio = 'Selecciona el servicio podológico que necesitas.';
    }
    if (!values.fecha) {
      nextErrors.fecha = 'Elige una fecha preferida para tu atención.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedMessage(null);
      return;
    }

    const formattedDate = form.fecha.split('-').reverse().join('/');
    const lines = [
      `Hola *Podología Nelly*, deseo agendar una cita online:`,
      `• *Paciente:* ${form.nombre.trim()}`,
      `• *Teléfono:* ${form.telefono.trim()}`,
      `• *Servicio:* ${form.servicio}`,
      `• *Fecha preferida:* ${formattedDate}`,
      `• *Turno:* ${form.turno}`,
    ];
    if (form.notas.trim()) {
      lines.push(`• *Detalle adicional:* ${form.notas.trim()}`);
    }
    lines.push('Quedo atento(a) a la confirmación. ¡Gracias!');

    setPreparedMessage(lines.join('\n'));
    setCopied(false);

    window.setTimeout(() => {
      confirmationRef.current?.focus();
    }, 60);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    'Hola Podología Nelly, deseo agendar una cita rápida por WhatsApp. ¿Qué horarios tienen hoy?'
  );

  return (
    <section
      id="citas"
      aria-labelledby="titulo-citas"
      className="w-full bg-white py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm font-bold text-[#0E7490]">
            Citas Online · Integración directa a WhatsApp
          </p>
          <h2
            id="titulo-citas"
            className="mt-1.5 sm:mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Agenda tu atención podológica en menos de un minuto
          </h2>
          <p className="mt-2.5 sm:mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
            Elige el servicio, la fecha y el horario que prefieras. Generaremos tu solicitud
            lista para enviarse directamente a nuestro WhatsApp{' '}
            <span className="font-bold text-slate-900 tabular-nums">
              {CLINIC_INFO.whatsappDisplay}
            </span>
            .
          </p>
        </motion.div>

        <div className="mt-7 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Online Booking Form */}
          <div className="rounded-2xl border border-[#dce8ee] bg-white p-4 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cita-nombre"
                    className="block text-sm font-bold text-slate-900"
                  >
                    Nombre y apellido <span className="text-[#C2185B]">*</span>
                  </label>
                  <input
                    id="cita-nombre"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.nombre}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, nombre: e.target.value }));
                      if (errors.nombre) setErrors((prev) => ({ ...prev, nombre: undefined }));
                    }}
                    placeholder="Ej. María Fernández"
                    aria-invalid={Boolean(errors.nombre)}
                    aria-describedby={errors.nombre ? 'error-nombre' : undefined}
                    className={`mt-2 block w-full min-h-[46px] rounded-lg border px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-500 transition-colors ${
                      errors.nombre
                        ? 'border-[#C2185B] bg-[#fdf2f8]'
                        : 'border-slate-300 bg-white focus:border-[#0E7490]'
                    }`}
                  />
                  {errors.nombre && (
                    <p
                      id="error-nombre"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[#9D174D]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.nombre}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cita-telefono"
                    className="block text-sm font-bold text-slate-900"
                  >
                    Celular / WhatsApp <span className="text-[#C2185B]">*</span>
                  </label>
                  <input
                    id="cita-telefono"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    value={form.telefono}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, telefono: e.target.value }));
                      if (errors.telefono)
                        setErrors((prev) => ({ ...prev, telefono: undefined }));
                    }}
                    placeholder="Ej. 943 574 731"
                    aria-invalid={Boolean(errors.telefono)}
                    aria-describedby={errors.telefono ? 'error-telefono' : undefined}
                    className={`mt-2 block w-full min-h-[46px] rounded-lg border px-4 py-2.5 text-base text-slate-900 tabular-nums placeholder:text-slate-500 transition-colors ${
                      errors.telefono
                        ? 'border-[#C2185B] bg-[#fdf2f8]'
                        : 'border-slate-300 bg-white focus:border-[#0E7490]'
                    }`}
                  />
                  {errors.telefono && (
                    <p
                      id="error-telefono"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[#9D174D]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.telefono}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cita-servicio"
                    className="block text-sm font-bold text-slate-900"
                  >
                    Servicio de interés <span className="text-[#C2185B]">*</span>
                  </label>
                  <select
                    id="cita-servicio"
                    value={form.servicio}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, servicio: e.target.value }));
                      if (errors.servicio)
                        setErrors((prev) => ({ ...prev, servicio: undefined }));
                    }}
                    aria-invalid={Boolean(errors.servicio)}
                    className="mt-2 block w-full min-h-[46px] rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 focus:border-[#0E7490]"
                  >
                    <option value="Consulta Podológica Inicial (Gratis)">
                      Consulta Podológica Inicial (Gratis)
                    </option>
                    {PODIATRY_SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cita-fecha"
                    className="block text-sm font-bold text-slate-900"
                  >
                    Fecha preferida <span className="text-[#C2185B]">*</span>
                  </label>
                  <input
                    id="cita-fecha"
                    type="date"
                    min={todayIso}
                    required
                    value={form.fecha}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, fecha: e.target.value }));
                      if (errors.fecha) setErrors((prev) => ({ ...prev, fecha: undefined }));
                    }}
                    aria-invalid={Boolean(errors.fecha)}
                    aria-describedby={errors.fecha ? 'error-fecha' : undefined}
                    className={`mt-2 block w-full min-h-[46px] rounded-lg border px-4 py-2.5 text-base text-slate-900 tabular-nums ${
                      errors.fecha
                        ? 'border-[#C2185B] bg-[#fdf2f8]'
                        : 'border-slate-300 bg-white focus:border-[#0E7490]'
                    }`}
                  />
                  {errors.fecha && (
                    <p
                      id="error-fecha"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[#9D174D]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.fecha}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Accessible Time Slot Selector */}
              <fieldset>
                <legend className="text-sm font-bold text-slate-900">
                  Turno horario preferido
                </legend>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = form.turno === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, turno: slot }))}
                        aria-pressed={isSelected}
                        className={`min-h-[46px] rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors sm:text-sm ${
                          isSelected
                            ? 'border-[#0E7490] bg-[#ecfeff] text-[#0E7490]'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="cita-notas"
                  className="block text-sm font-bold text-slate-900"
                >
                  Comentarios o molestia (opcional)
                </label>
                <textarea
                  id="cita-notas"
                  rows={3}
                  value={form.notas}
                  onChange={(e) => setForm((prev) => ({ ...prev, notas: e.target.value }))}
                  placeholder="Ej. Tengo molestia por uñero en el pie derecho o consulta para paciente con diabetes."
                  className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-500 focus:border-[#0E7490]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#C2185B] px-6 py-3.5 text-base font-bold text-white shadow-xs transition-colors duration-150 hover:bg-[#9D174D]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Generar reserva para WhatsApp</span>
              </button>
            </form>

            {/* Verified Confirmation & Direct WhatsApp Launch Card */}
            {preparedMessage && (
              <div
                ref={confirmationRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border-2 border-[#0E7490] bg-[#ecfeff] p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-slate-900">
                      Tu solicitud de cita está lista para enviar
                    </h3>
                    <p className="mt-1 text-sm text-slate-800">
                      Haz clic en el botón para abrir WhatsApp con tus datos completados hacia{' '}
                      <strong className="tabular-nums">{CLINIC_INFO.whatsappDisplay}</strong>.
                    </p>

                    <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-[#0E7490]/25 bg-white p-3.5 font-sans text-sm leading-relaxed text-slate-800">
                      {preparedMessage}
                    </pre>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(preparedMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0E7490] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#155E75] whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Enviar ahora por WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-[#0E7490]" aria-hidden="true" />
                            <span>Mensaje copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>Copiar mensaje</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Direct WhatsApp Fast-Track & Clinic Details */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#dce8ee] bg-[#f6fafb] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-sm font-bold text-[#C2185B]">Atención rápida</p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
                ¿Prefieres escribirnos directamente ahora?
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                Si tienes dolor por uñero o deseas confirmar un espacio para hoy mismo,
                comunícate al instante por WhatsApp o teléfono fijo.
              </p>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#0E7490] px-5 py-3 text-base font-bold text-white transition-colors duration-150 hover:bg-[#155E75]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp {CLINIC_INFO.whatsappDisplay}</span>
              </a>

              <div className="mt-8 space-y-5 border-t border-[#dce8ee] pt-6 text-sm text-slate-800">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-slate-900">Teléfonos de contacto</p>
                    <p className="mt-0.5 tabular-nums text-slate-700">
                      WhatsApp / RPC: {CLINIC_INFO.whatsappDisplay}
                    </p>
                    <p className="tabular-nums text-slate-700">
                      Teléfono fijo: {CLINIC_INFO.landlineDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-slate-900">Horario de atención</p>
                    <p className="mt-0.5 text-slate-700 tabular-nums">
                      {CLINIC_INFO.scheduleWeekdays}
                    </p>
                    <p className="text-slate-700">{CLINIC_INFO.scheduleSunday}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CreditCard
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-slate-900">Medios de pago</p>
                    <p className="mt-0.5 text-slate-700">
                      {CLINIC_INFO.payments.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-[#C2185B]/25 bg-[#fdf2f8] p-4">
              <p className="text-sm font-bold text-[#9D174D]">
                Recuerda: tu primera evaluación podológica es gratis
              </p>
              <p className="mt-1 text-sm text-slate-800">
                Evaluamos tu caso sin compromiso para indicarte el tratamiento ideal y su
                costo antes de empezar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
