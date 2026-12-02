import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ShieldCheck, Sparkles, HeartHandshake } from 'lucide-react';
import { CLINIC_PHOTOS } from '../data/clinicData';

const CLINICAL_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Bioseguridad y esterilización rigurosa',
    description:
      'Todo el instrumental podológico pasa por procesos estrictos de desinfección y esterilización antes de cada atención.',
  },
  {
    icon: HeartHandshake,
    title: 'Trato cercano para todas las edades',
    description:
      'Atendemos con paciencia y cuidado especializado a niños, adultos, pacientes con pie diabético y adultos mayores.',
  },
  {
    icon: Sparkles,
    title: 'Evaluación inicial sin costo',
    description:
      'Revisamos el estado real de tus uñas y piel antes de recomendar cualquier tratamiento, con información clara desde el inicio.',
  },
];

export default function ClinicGallerySection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedPhotoId, setSelectedPhotoId] = useState(CLINIC_PHOTOS[0].id);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const activePhoto =
    CLINIC_PHOTOS.find((photo) => photo.id === selectedPhotoId) ?? CLINIC_PHOTOS[0];

  return (
    <section
      id="consultorio"
      aria-labelledby="titulo-consultorio"
      className="w-full border-y border-[#dce8ee] bg-[#f6fafb] py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm font-bold text-[#C2185B]">
            Nuestro consultorio en Santa Anita
          </p>
          <h2
            id="titulo-consultorio"
            className="mt-1.5 sm:mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Conoce Podología Nelly antes de tu visita
          </h2>
          <p className="mt-2.5 sm:mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
            Fotografías reales de nuestra identidad, fachada e ingreso en Av. Ruiseñores 504
            para que ubiques fácilmente el consultorio y vengas con total confianza.
          </p>
        </motion.div>

        {/* Balanced 2-column showcase: Real Photos + Clinical Guarantees */}
        <div className="mt-7 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Real Photo Viewer */}
          <div className="flex flex-col justify-between gap-3 sm:gap-4 lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-[#dce8ee] bg-white">
              <div className="aspect-[16/10] w-full bg-slate-100">
                {!failedPhotos[activePhoto.id] ? (
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedPhotos((prev) => ({ ...prev, [activePhoto.id]: true }))
                    }
                    className="h-full w-full object-contain bg-[#edf6f8]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#edf6f8] p-6 text-center text-sm font-semibold text-slate-700">
                    {activePhoto.title}
                  </div>
                )}
              </div>
              <div className="border-t border-[#dce8ee] bg-white px-4 py-3 sm:px-5 sm:py-4">
                <h3 className="text-sm sm:text-base font-bold text-slate-900">{activePhoto.title}</h3>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-700">{activePhoto.caption}</p>
              </div>
            </div>

            {/* Compact 4-Column Thumbnail Strip even on mobile */}
            <div
              role="group"
              aria-label="Galería de fotografías reales del consultorio"
              className="grid grid-cols-4 gap-2 sm:gap-3"
            >
              {CLINIC_PHOTOS.map((photo) => {
                const isSelected = photo.id === activePhoto.id;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setSelectedPhotoId(photo.id)}
                    aria-pressed={isSelected}
                    className={`group overflow-hidden rounded-xl border-2 bg-white text-left transition-colors ${
                      isSelected
                        ? 'border-[#C2185B]'
                        : 'border-[#dce8ee] hover:border-[#0E7490]'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#edf6f8]">
                      {!failedPhotos[photo.id] ? (
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedPhotos((prev) => ({ ...prev, [photo.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center p-2 text-xs text-slate-600">
                          Foto
                        </div>
                      )}
                    </div>
                    <p className="truncate px-1.5 sm:px-2.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-slate-800">
                      {photo.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clinical Commitments Column */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#dce8ee] bg-white p-5 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#0E7490]">Por qué elegirnos</p>
              <h3 className="mt-1.5 sm:mt-2 text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                Cuidado podológico honesto, higiénico y efectivo
              </h3>
              <p className="mt-2 sm:mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                Combinamos experiencia clínica con atención cálida para resolver problemas de
                uñas, callosidades, hongos y pie diabético en un ambiente seguro.
              </p>

              <div className="mt-5 sm:mt-8 divide-y divide-[#dce8ee]">
                {CLINICAL_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="flex gap-3.5 py-4 sm:py-5 first:pt-0 last:pb-0">
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf6f8] text-[#0E7490]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-slate-900">
                          {pillar.title}
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-700">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 sm:mt-8 border-t border-[#dce8ee] pt-4 sm:pt-6">
              <p className="text-xs sm:text-sm font-medium text-slate-700">
                ¿Tienes dudas sobre tu caso? Abre nuestro asistente de preguntas frecuentes o
                agenda directamente tu evaluación gratuita.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
