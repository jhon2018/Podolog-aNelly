import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CHATBOT_FAQS,
  CLINIC_INFO,
  type FaqOption,
} from '../data/clinicData';

const BOT_RESPONSE_DELAY_MS = 2000;

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  paragraphs: string[];
  action?: FaqOption['action'];
}

interface FaqChatbotProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    sender: 'bot',
    paragraphs: [
      '¡Hola! Soy el asistente virtual de Podología Nelly.',
      'Selecciona cualquiera de las preguntas frecuentes de abajo y en 2 segundos te mostraré toda la información detallada.',
    ],
  },
];

/* Crisp vector Bot icon modeled directly on the user's attached blue 3D robot character */
function BotAvatarSvg({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="botHeadGrad" x1="12" y1="14" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="botScreenGrad" x1="16" y1="22" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      {/* Antenna stem & ball */}
      <rect x="29.5" y="11" width="5" height="6" rx="2" fill="#0EA5E9" />
      <circle cx="32" cy="8.5" r="5.5" fill="url(#botHeadGrad)" />
      <circle cx="30.2" cy="6.8" r="1.6" fill="#BAE6FD" opacity="0.85" />
      {/* Side ears */}
      <rect x="4" y="27" width="7" height="17" rx="3.5" fill="#0284C7" />
      <rect x="53" y="27" width="7" height="17" rx="3.5" fill="#0284C7" />
      {/* Main rounded robot head */}
      <rect
        x="9"
        y="16"
        width="46"
        height="39"
        rx="16"
        fill="url(#botHeadGrad)"
        stroke="#BAE6FD"
        strokeWidth="1.2"
      />
      {/* Dark screen face */}
      <rect
        x="15"
        y="22"
        width="34"
        height="27"
        rx="10.5"
        fill="url(#botScreenGrad)"
      />
      {/* Friendly eyes */}
      <ellipse cx="24.5" cy="33.5" rx="3.6" ry="4.5" fill="#FFFFFF" />
      <ellipse cx="39.5" cy="33.5" rx="3.6" ry="4.5" fill="#FFFFFF" />
      {/* Friendly smile */}
      <path
        d="M26.5 41.5C28 43.8 36 43.8 37.5 41.5"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Crisp vector WhatsApp icon modeled directly on the user's attached green WhatsApp badge */
function WhatsAppIconSvg({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 10C19.85 10 10 19.75 10 31.78C10 35.87 11.15 39.7 13.14 42.98L10.35 53.15L20.84 50.41C23.98 52.18 27.86 53.56 32 53.56C44.15 53.56 54 43.81 54 31.78C54 19.75 44.15 10 32 10Z"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path
        d="M25.1 22.4C24.5 21.1 23.85 21.05 23.25 21.02C22.77 21 22.22 21 21.67 21C21.12 21 20.22 21.21 19.47 22.02C18.72 22.84 16.6 24.81 16.6 28.81C16.6 32.81 19.54 36.68 19.95 37.23C20.36 37.78 25.63 46.27 33.97 49.55C40.91 52.28 42.32 51.73 43.82 51.59C45.32 51.45 48.67 49.62 49.35 47.69C50.03 45.76 50.03 44.11 49.83 43.76C49.62 43.42 49.08 43.21 48.26 42.8C47.44 42.38 43.41 40.42 42.66 40.14C41.91 39.87 41.36 39.73 40.81 40.56C40.26 41.38 38.7 43.21 38.22 43.76C37.74 44.31 37.26 44.38 36.44 43.97C35.62 43.55 32.98 42.7 29.85 39.94C27.41 37.79 25.77 35.13 25.29 34.3C24.81 33.48 25.24 33.03 25.65 32.62C26.02 32.25 26.47 31.66 26.88 31.18C27.29 30.7 27.43 30.35 27.7 29.8C27.97 29.25 27.84 28.77 27.63 28.35C27.43 27.94 25.81 23.92 25.1 22.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export default function FaqChatbot({ isOpen, onToggle }: FaqChatbotProps) {
  const prefersReducedMotion = useReducedMotion();
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const [askedIds, setAskedIds] = useState<string[]>([]);
  const timerRef = useRef<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 80);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onToggle(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onToggle]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [messages, isTyping, isOpen, prefersReducedMotion]);

  const handleSelectOption = (faq: FaqOption) => {
    if (isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${faq.id}-${Date.now()}`,
      sender: 'user',
      paragraphs: [faq.label],
    };

    setMessages((prev) => [...prev, userMsg]);
    setAskedIds((prev) => (prev.includes(faq.id) ? prev : [...prev, faq.id]));
    setIsTyping(true);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    // Required 2-second waiting/typing interaction before showing detailed response
    timerRef.current = window.setTimeout(() => {
      const botMsg: ChatMessage = {
        id: `bot-${faq.id}-${Date.now()}`,
        sender: 'bot',
        paragraphs: faq.answer,
        action: faq.action,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
      timerRef.current = null;
    }, BOT_RESPONSE_DELAY_MS);
  };

  const handleReset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsTyping(false);
    setMessages(INITIAL_MESSAGES);
    setAskedIds([]);
  };

  const handleJumpToBooking = () => {
    onToggle(false);
    const target = document.getElementById('citas');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const floatingWhatsAppUrl = buildWhatsAppUrl(
    'Hola Podología Nelly, vengo desde su página web y deseo consultar o agendar una cita.'
  );

  return (
    <div className="fixed right-2.5 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6 sm:gap-3">
      {/* Chatbot Dialog Panel — Uses 100dvh so Edge & Chrome mobile toolbars never clip the panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-modal="false"
            aria-label="Asistente de preguntas frecuentes de Podología Nelly"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-[min(72dvh,560px)] sm:h-[min(78dvh,620px)] w-[min(calc(100vw-1.25rem),400px)] flex-col overflow-hidden rounded-2xl border border-[#dce8ee] bg-white shadow-2xl"
          >
            {/* Dialog Header */}
            <div className="flex items-center justify-between gap-2.5 bg-[#0E7490] px-3.5 py-2.5 sm:px-4 sm:py-3.5 text-white">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 p-1">
                  <BotAvatarSvg className="h-7 w-7 sm:h-8 sm:w-8" />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-sm sm:text-base font-bold leading-tight text-white">
                    Asistente {CLINIC_INFO.brandName}
                  </h2>
                  <p className="mt-0.5 truncate text-[11px] sm:text-xs text-cyan-100">
                    Elige una pregunta para ver la respuesta
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reiniciar conversación"
                  title="Reiniciar conversación"
                  className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => onToggle(false)}
                  aria-label="Cerrar asistente virtual"
                  className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Conversation Messages Stream */}
            <div
              aria-live="polite"
              aria-atomic="false"
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[#f6fafb] p-3 sm:p-4"
            >
              {messages.map((message) => {
                const isUser = message.sender === 'user';
                return (
                  <div
                    key={message.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm leading-relaxed ${
                        isUser
                          ? 'rounded-br-sm bg-[#C2185B] font-medium text-white'
                          : 'rounded-bl-sm border border-[#dce8ee] bg-white text-slate-800'
                      }`}
                    >
                      <div className="space-y-1.5 sm:space-y-2">
                        {message.paragraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>

                      {/* Contextual Action Button inside Bot Response */}
                      {!isUser && message.action && (
                        <div className="mt-2.5 border-t border-[#dce8ee] pt-2.5">
                          {message.action.type === 'whatsapp' && (
                            <a
                              href={buildWhatsAppUrl(
                                message.action.whatsappMessage ??
                                  'Hola Podología Nelly, deseo más información.'
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0E7490] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#155E75]"
                            >
                              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{message.action.label}</span>
                            </a>
                          )}

                          {message.action.type === 'maps' && (
                            <a
                              href={CLINIC_INFO.googleMapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0E7490] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#155E75]"
                            >
                              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{message.action.label}</span>
                            </a>
                          )}

                          {message.action.type === 'booking' && (
                            <button
                              type="button"
                              onClick={handleJumpToBooking}
                              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#C2185B] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#9D174D]"
                            >
                              <CalendarCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{message.action.label}</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* 2-Second Waiting / Typing Indicator (...) */}
              {isTyping && (
                <div className="flex items-start" role="status" aria-live="polite">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-[#dce8ee] bg-white px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-700">
                    <span>Escribiendo respuesta</span>
                    <span className="inline-flex items-center gap-1" aria-hidden="true">
                      <motion.span
                        animate={prefersReducedMotion ? undefined : { opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: 0 }}
                        className="h-1.5 w-1.5 rounded-full bg-[#0E7490]"
                      />
                      <motion.span
                        animate={prefersReducedMotion ? undefined : { opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: 0.2 }}
                        className="h-1.5 w-1.5 rounded-full bg-[#0E7490]"
                      />
                      <motion.span
                        animate={prefersReducedMotion ? undefined : { opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: 0.4 }}
                        className="h-1.5 w-1.5 rounded-full bg-[#0E7490]"
                      />
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Interactive Clickable FAQ Options Panel */}
            <div className="border-t border-[#dce8ee] bg-white p-2.5 sm:p-3">
              <p className="mb-1.5 px-1 text-[11px] sm:text-xs font-bold text-slate-700">
                {isTyping
                  ? 'Preparando información detallada...'
                  : 'Toca una pregunta frecuente:'}
              </p>
              <div className="max-h-[145px] sm:max-h-[175px] space-y-1.5 overflow-y-auto overscroll-contain pr-1">
                {CHATBOT_FAQS.map((faq) => {
                  const alreadyAsked = askedIds.includes(faq.id);
                  return (
                    <button
                      key={faq.id}
                      type="button"
                      disabled={isTyping}
                      onClick={() => handleSelectOption(faq)}
                      className={`flex min-h-[38px] sm:min-h-[40px] w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 sm:px-3 sm:py-2 text-left text-xs font-semibold transition-colors ${
                        isTyping
                          ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
                          : alreadyAsked
                          ? 'border-[#0E7490]/35 bg-[#f6fafb] text-slate-800 hover:border-[#0E7490] hover:bg-[#ecfeff]'
                          : 'border-[#dce8ee] bg-white text-slate-900 hover:border-[#C2185B] hover:bg-[#fdf2f8] hover:text-[#9D174D]'
                      }`}
                    >
                      <span className="leading-snug">{faq.label}</span>
                      {alreadyAsked ? (
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#0E7490]" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Staggered Bouncing Floating Launchers — Compact on mobile, full size on sm+ */}
      <div className="flex items-end gap-1.5 sm:gap-4">
        {/* 1. WhatsApp Action Button + "¡Comunícate ya!" Notification Bubble (Bumps & Pops in/out at delay = 0s) */}
        <motion.a
          href={floatingWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`¡Comunícate ya! Escribir por WhatsApp a Podología Nelly al ${CLINIC_INFO.whatsappDisplay}`}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -8, 0, -2.5, 0, 0],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: 2,
                  times: [0, 0.14, 0.28, 0.36, 0.45, 1],
                  repeat: Infinity,
                  delay: 0,
                  ease: 'easeOut',
                }
          }
          className="group relative flex flex-col items-center focus:outline-none"
        >
          {/* Notification Callout Bubble — Appears and disappears periodically */}
          <motion.span
            animate={
              prefersReducedMotion
                ? { opacity: 1, scale: 1, y: 0 }
                : {
                    opacity: [0, 1, 1, 0, 0],
                    scale: [0.85, 1, 1, 0.9, 0.85],
                    y: [5, 0, 0, 3, 5],
                  }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    duration: 4,
                    times: [0, 0.08, 0.42, 0.5, 1],
                    repeat: Infinity,
                    delay: 0,
                    ease: 'easeInOut',
                  }
            }
            className="relative mb-1.5 sm:mb-2 inline-flex items-center gap-1 rounded-lg sm:rounded-xl border border-emerald-700/20 bg-white px-2 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs font-extrabold text-slate-900 shadow-md whitespace-nowrap origin-bottom"
          >
            <span>¡Comunícate ya!</span>
            <span
              aria-hidden="true"
              className="flex h-3.5 min-w-[14px] sm:h-4 sm:min-w-[16px] items-center justify-center rounded-full bg-[#C2185B] px-1 text-[9px] sm:text-[10px] font-bold leading-none text-white"
            >
              1
            </span>
            {/* Speech bubble pointer triangle */}
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-r border-b border-emerald-700/20 bg-white"
            />
          </motion.span>

          {/* Green WhatsApp Rounded Button (46px mobile / 58px desktop) */}
          <span className="relative flex h-[46px] w-[46px] sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl bg-[#16A34A] text-white shadow-xl ring-2 ring-white transition-colors duration-150 group-hover:bg-[#15803D]">
            <WhatsAppIconSvg className="h-7 w-7 sm:h-9 sm:w-9" />
          </span>
        </motion.a>

        {/* 2. Bot FAQ Action Button + "¡Conversa conmigo!" Notification Bubble (Bumps at 1s offset & Pops in/out at 2s offset) */}
        <motion.button
          type="button"
          onClick={() => onToggle(!isOpen)}
          aria-expanded={isOpen}
          aria-label={
            isOpen
              ? 'Cerrar asistente virtual de preguntas frecuentes'
              : '¡Conversa conmigo! Abrir asistente virtual de preguntas frecuentes'
          }
          animate={
            prefersReducedMotion || isOpen
              ? { y: 0 }
              : {
                  y: [0, -8, 0, -2.5, 0, 0],
                }
          }
          transition={
            prefersReducedMotion || isOpen
              ? undefined
              : {
                  duration: 2,
                  times: [0, 0.14, 0.28, 0.36, 0.45, 1],
                  repeat: Infinity,
                  delay: 1,
                  ease: 'easeOut',
                }
          }
          className="group relative flex flex-col items-center focus:outline-none"
        >
          {/* Notification Callout Bubble — Appears and disappears alternating with WhatsApp */}
          {!isOpen && (
            <motion.span
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1, y: 0 }
                  : {
                      opacity: [0, 1, 1, 0, 0],
                      scale: [0.85, 1, 1, 0.9, 0.85],
                      y: [5, 0, 0, 3, 5],
                    }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 4,
                      times: [0, 0.08, 0.42, 0.5, 1],
                      repeat: Infinity,
                      delay: 2,
                      ease: 'easeInOut',
                    }
              }
              className="relative mb-1.5 sm:mb-2 inline-flex items-center gap-1 rounded-lg sm:rounded-xl border border-[#0E7490]/25 bg-white px-2 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs font-extrabold text-slate-900 shadow-md whitespace-nowrap origin-bottom"
            >
              <span>¡Conversa conmigo!</span>
              <span
                aria-hidden="true"
                className="flex h-3.5 min-w-[14px] sm:h-4 sm:min-w-[16px] items-center justify-center rounded-full bg-[#C2185B] px-1 text-[9px] sm:text-[10px] font-bold leading-none text-white"
              >
                1
              </span>
              {/* Speech bubble pointer triangle */}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-r border-b border-[#0E7490]/25 bg-white"
              />
            </motion.span>
          )}

          {/* Friendly 3D Blue Bot Rounded Button (46px mobile / 58px desktop) */}
          <span
            className={`relative flex h-[46px] w-[46px] sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl text-white shadow-xl ring-2 ring-white transition-colors duration-150 ${
              isOpen
                ? 'bg-[#C2185B] hover:bg-[#9D174D]'
                : 'bg-[#0F172A] hover:bg-[#1E293B]'
            }`}
          >
            {isOpen ? (
              <X className="h-6 w-6 sm:h-7 sm:w-7 text-white" aria-hidden="true" />
            ) : (
              <BotAvatarSvg className="h-9 w-9 sm:h-11 sm:w-11" />
            )}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
