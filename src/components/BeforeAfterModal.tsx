import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeftRight,
  CalendarPlus,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  type BeforeIssueType,
  type PodiatryService,
} from '../data/clinicData';

interface BeforeAfterModalProps {
  service: PodiatryService | null;
  onClose: () => void;
  onBookService: (service: PodiatryService) => void;
}

/* Tailored clinical visual simulation layer for the "ANTES" (Before) side so the same realistic human photograph clearly demonstrates the pre-treatment condition vs the healthy post-treatment result */
function BeforeConditionLayer({
  issueType,
  hotspotX,
  hotspotY,
}: {
  issueType: BeforeIssueType;
  hotspotX: number;
  hotspotY: number;
}) {
  const isFungalOrCallus =
    issueType === 'fungal' ||
    issueType === 'callus' ||
    issueType === 'wart' ||
    issueType === 'pedicure';

  const isInflamed =
    issueType === 'ingrown' ||
    issueType === 'diabetic' ||
    issueType === 'orthotic';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle clinical desaturated pre-treatment tone */}
      <div className="absolute inset-0 bg-amber-950/15 mix-blend-multiply" />

      {/* Localized clinical condition highlight at the exact anatomical hotspot */}
      <div
        style={{
          left: `${hotspotX}%`,
          top: `${hotspotY}%`,
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2"
      >
        {isFungalOrCallus && (
          <div className="h-28 w-28 sm:h-36 sm:w-36 rounded-full bg-radial from-amber-600/55 via-yellow-700/30 to-transparent blur-md mix-blend-multiply" />
        )}
        {isInflamed && (
          <div className="h-28 w-28 sm:h-36 sm:w-36 rounded-full bg-radial from-rose-600/55 via-red-500/25 to-transparent blur-md mix-blend-multiply" />
        )}
        {!isFungalOrCallus && !isInflamed && (
          <div className="h-28 w-28 sm:h-36 sm:w-36 rounded-full bg-radial from-amber-700/45 via-rose-500/20 to-transparent blur-md mix-blend-multiply" />
        )}

        {/* Precise clinical focus ring marking the zone requiring treatment */}
        <div className="absolute inset-0 m-auto h-16 w-16 sm:h-20 sm:w-20 rounded-full border-2 border-dashed border-amber-200/90 shadow-inner" />
      </div>
    </div>
  );
}

export default function BeforeAfterModal({
  service,
  onClose,
  onBookService,
}: BeforeAfterModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [sliderPercent, setSliderPercent] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Reset slider to 50% and run a subtle introductory nudge when a service opens
  useEffect(() => {
    if (!service) return;
    setImageError(false);
    setSliderPercent(50);

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    if (prefersReducedMotion) {
      return () => window.clearTimeout(focusTimer);
    }

    const t1 = window.setTimeout(() => setSliderPercent(34), 320);
    const t2 = window.setTimeout(() => setSliderPercent(66), 720);
    const t3 = window.setTimeout(() => setSliderPercent(50), 1120);

    return () => {
      window.clearTimeout(focusTimer);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [service, prefersReducedMotion]);

  // Escape key & body scroll lock
  useEffect(() => {
    if (!service) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        setSliderPercent((prev) => Math.max(5, prev - 5));
      } else if (event.key === 'ArrowRight') {
        setSliderPercent((prev) => Math.min(95, prev + 5));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  const updateSliderFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, rawPercent));
    setSliderPercent(Math.round(clamped * 10) / 10);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateSliderFromClientX(event.clientX);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSliderFromClientX(event.clientX);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-antes-despues-titulo"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Modal Container — Compact & Responsive for Mobile and Desktop */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-[960px] flex-col overflow-hidden rounded-2xl border border-[#dce8ee] bg-white shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#dce8ee] bg-white px-4 py-3 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0E7490] tabular-nums">
                  <span className="text-[#C2185B]">{service.index}.</span>
                  <span>{service.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>Comparador Clínico Antes | Después</span>
                </div>
                <h2
                  id="modal-antes-despues-titulo"
                  className="mt-0.5 truncate text-base font-extrabold tracking-tight text-slate-900 sm:text-xl"
                >
                  {service.title}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar comparador de antes y después"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#dce8ee] bg-[#f6fafb] text-slate-700 transition-colors hover:bg-[#C2185B] hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                {/* Left Column: Interactive Split-Bar (|) Before & After Viewport */}
                <div className="lg:col-span-7">
                  <div
                    ref={containerRef}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className="group relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-xl border border-[#dce8ee] bg-slate-900 shadow-md touch-none"
                  >
                    {/* 1. Base Layer: DESPUÉS (Healthy Treated Foot Result — Full Width) */}
                    {!imageError ? (
                      <img
                        src={service.image}
                        alt={`Resultado después del tratamiento: ${service.imageAlt}`}
                        referrerPolicy="no-referrer"
                        draggable={false}
                        onError={() => setImageError(true)}
                        className={`h-full w-full object-cover brightness-105 contrast-105 saturate-110 ${
                          service.imageFocusClass ?? 'object-center'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0E7490] to-slate-900 p-6 text-center text-sm font-bold text-white">
                        Resultado Clínico Después — {service.title}
                      </div>
                    )}

                    {/* Healthy Result Glow & Check Indicator on the Right (DESPUÉS) */}
                    <div
                      style={{
                        left: `${service.hotspotX}%`,
                        top: `${service.hotspotY}%`,
                      }}
                      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    >
                      <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full border-2 border-emerald-300/80 bg-emerald-400/10 shadow-sm" />
                    </div>

                    {/* 2. Clipped Overlay Layer: ANTES (Pre-Treatment Condition — Clipped by Slider Bar |) */}
                    <div
                      style={{
                        clipPath: `inset(0 ${100 - sliderPercent}% 0 0)`,
                      }}
                      className="absolute inset-0 overflow-hidden"
                    >
                      {!imageError ? (
                        <img
                          src={service.image}
                          alt={`Estado antes del tratamiento: ${service.title}`}
                          referrerPolicy="no-referrer"
                          draggable={false}
                          className={`h-full w-full object-cover sepia-[.42] contrast-125 brightness-90 saturate-[.75] ${
                            service.imageFocusClass ?? 'object-center'
                          }`}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-slate-800 p-6 text-center text-sm font-bold text-amber-200">
                          Estado Clínico Antes — {service.title}
                        </div>
                      )}

                      <BeforeConditionLayer
                        issueType={service.beforeIssueType}
                        hotspotX={service.hotspotX}
                        hotspotY={service.hotspotY}
                      />
                    </div>

                    {/* Top Corner Floating Labels: ANTES (Left) & DESPUÉS (Right) */}
                    <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg bg-slate-950/80 px-3 py-1.5 text-xs font-extrabold tracking-wide text-amber-200 backdrop-blur-xs transition-opacity duration-150 ${
                          sliderPercent < 14 ? 'opacity-20' : 'opacity-100'
                        }`}
                      >
                        <span>ANTES</span>
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg bg-[#0E7490]/95 px-3 py-1.5 text-xs font-extrabold tracking-wide text-white shadow-sm backdrop-blur-xs transition-opacity duration-150 ${
                          sliderPercent > 86 ? 'opacity-20' : 'opacity-100'
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>DESPUÉS</span>
                      </span>
                    </div>

                    {/* 3. Center Vertical Split Bar ( | ) with Ergonomic Drag Handle */}
                    <div
                      style={{ left: `${sliderPercent}%` }}
                      className="pointer-events-none absolute inset-y-0 z-30 -translate-x-1/2"
                      aria-hidden="true"
                    >
                      {/* High-contrast vertical bar | */}
                      <div className="h-full w-[3px] bg-white shadow-[0_0_12px_rgba(15,23,42,0.85)]" />

                      {/* Center Tactile Handle */}
                      <div
                        className={`absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#C2185B] text-white shadow-xl transition-transform duration-150 ${
                          isDragging ? 'scale-110 bg-[#9D174D]' : 'group-hover:scale-105'
                        }`}
                      >
                        <ArrowLeftRight className="h-5 w-5" />
                      </div>
                    </div>

                    {/* Bottom Instruction Overlay */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent px-3.5 pt-6 pb-2.5 text-center">
                      <p className="text-[11px] sm:text-xs font-semibold text-white">
                        Desliza la barra central <span className="font-extrabold text-cyan-200">|</span> hacia la izquierda o derecha para comparar el cambio
                      </p>
                    </div>
                  </div>

                  {/* Quick Comparison Presets & Accessible Range Slider */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#dce8ee] bg-[#f6fafb] px-3 py-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSliderPercent(88)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                          sliderPercent >= 75
                            ? 'bg-slate-900 text-white'
                            : 'bg-white text-slate-700 border border-[#dce8ee] hover:bg-slate-100'
                        }`}
                      >
                        Ver Antes
                      </button>
                      <button
                        type="button"
                        onClick={() => setSliderPercent(50)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                          sliderPercent > 25 && sliderPercent < 75
                            ? 'bg-[#0E7490] text-white'
                            : 'bg-white text-slate-700 border border-[#dce8ee] hover:bg-slate-100'
                        }`}
                      >
                        50% | 50%
                      </button>
                      <button
                        type="button"
                        onClick={() => setSliderPercent(12)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                          sliderPercent <= 25
                            ? 'bg-[#C2185B] text-white'
                            : 'bg-white text-slate-700 border border-[#dce8ee] hover:bg-slate-100'
                        }`}
                      >
                        Ver Después
                      </button>
                    </div>

                    <div className="flex flex-1 items-center gap-2 min-w-[130px] max-w-[200px]">
                      <label htmlFor="comparador-rango" className="sr-only">
                        Porcentaje de comparación Antes y Después
                      </label>
                      <input
                        id="comparador-rango"
                        type="range"
                        min={5}
                        max={95}
                        value={Math.round(sliderPercent)}
                        onChange={(e) => setSliderPercent(Number(e.target.value))}
                        className="h-2 w-full cursor-pointer accent-[#C2185B]"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Column: Before vs After Clinical Notes & Procedure Steps */}
                <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
                  {/* Before & After Comparison Cards */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    <div className="rounded-xl border border-amber-300/80 bg-amber-50/70 p-3.5">
                      <p className="text-xs font-extrabold uppercase tracking-wide text-amber-900">
                        Diagnóstico Inicial (Antes)
                      </p>
                      <h3 className="mt-1 text-sm font-bold text-slate-900">
                        {service.beforeConditionTitle}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        {service.beforeConditionNotes}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#0E7490]/35 bg-[#ecfeff] p-3.5">
                      <p className="text-xs font-extrabold uppercase tracking-wide text-[#0E7490]">
                        Resultado Clínico (Después)
                      </p>
                      <h3 className="mt-1 text-sm font-bold text-slate-900">
                        {service.afterResultTitle}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        {service.afterResultNotes}
                      </p>
                    </div>
                  </div>

                  {/* Step-by-Step Clinical Process */}
                  <div className="rounded-xl border border-[#dce8ee] bg-[#f6fafb] p-4">
                    <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
                      ¿Cómo realizamos este procedimiento?
                    </h3>
                    <ol className="mt-2.5 space-y-2">
                      {service.procedureSteps.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7490]"
                            aria-hidden="true"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Primary Conversion Actions */}
                  <div className="flex flex-col gap-2.5 pt-1 sm:flex-row lg:flex-col">
                    <button
                      type="button"
                      onClick={() => {
                        onBookService(service);
                        onClose();
                      }}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#C2185B] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#9D174D]"
                    >
                      <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Agendar este tratamiento</span>
                    </button>

                    <a
                      href={buildWhatsAppUrl(service.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#0E7490] bg-white px-4 py-2 text-sm font-bold text-[#0E7490] transition-colors hover:bg-[#0E7490] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Consultar caso por WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
