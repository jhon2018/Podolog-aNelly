import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ExternalLink,
  HelpCircle,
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
      '¡Hola! Bienvenido(a) a Podología Nelly.',
      'Selecciona cualquiera de las preguntas frecuentes de abajo y en 2 segundos te mostraré toda la información detallada.',
    ],
  },
];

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
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Chatbot Dialog Panel */}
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
            className="flex h-[min(78vh,620px)] w-[min(calc(100vw-2rem),410px)] flex-col overflow-hidden rounded-2xl border border-[#dce8ee] bg-white shadow-2xl"
          >
            {/* Dialog Header */}
            <div className="flex items-center justify-between gap-3 bg-[#0E7490] px-4 py-3.5 text-white">
              <div className="min-w-0">
                <h2 className="text-base font-bold leading-tight text-white">
                  Asistente {CLINIC_INFO.brandName}
                </h2>
                <p className="mt-0.5 text-xs text-cyan-100">
                  Elige una pregunta para ver la respuesta
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reiniciar conversación"
                  title="Reiniciar conversación"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => onToggle(false)}
                  aria-label="Cerrar asistente virtual"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Conversation Messages Stream */}
            <div
              aria-live="polite"
              aria-atomic="false"
              className="flex-1 space-y-3.5 overflow-y-auto bg-[#f6fafb] p-4"
            >
              {messages.map((message) => {
                const isUser = message.sender === 'user';
                return (
                  <div
                    key={message.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isUser
                          ? 'rounded-br-sm bg-[#C2185B] font-medium text-white'
                          : 'rounded-bl-sm border border-[#dce8ee] bg-white text-slate-800'
                      }`}
                    >
                      <div className="space-y-2">
                        {message.paragraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>

                      {/* Contextual Action Button inside Bot Response */}
                      {!isUser && message.action && (
                        <div className="mt-3 border-t border-[#dce8ee] pt-3">
                          {message.action.type === 'whatsapp' && (
                            <a
                              href={buildWhatsAppUrl(
                                message.action.whatsappMessage ??
                                  'Hola Podología Nelly, deseo más información.'
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0E7490] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#155E75]"
                            >
                              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{message.action.label}</span>
                            </a>
                          )}

                          {message.action.type === 'maps' && (
                            <a
                              href={CLINIC_INFO.googleMapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0E7490] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#155E75]"
                            >
                              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{message.action.label}</span>
                            </a>
                          )}

                          {message.action.type === 'booking' && (
                            <button
                              type="button"
                              onClick={handleJumpToBooking}
                              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#C2185B] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#9D174D]"
                            >
                              <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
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
                  <div className="inline-flex items-center gap-2.5 rounded-2xl rounded-bl-sm border border-[#dce8ee] bg-white px-4 py-3 text-sm font-medium text-slate-700">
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
            <div className="border-t border-[#dce8ee] bg-white p-3">
              <p className="mb-2 px-1 text-xs font-bold text-slate-700">
                {isTyping
                  ? 'Preparando información detallada...'
                  : 'Toca una pregunta frecuente:'}
              </p>
              <div className="max-h-[175px] space-y-1.5 overflow-y-auto pr-1">
                {CHATBOT_FAQS.map((faq) => {
                  const alreadyAsked = askedIds.includes(faq.id);
                  return (
                    <button
                      key={faq.id}
                      type="button"
                      disabled={isTyping}
                      onClick={() => handleSelectOption(faq)}
                      className={`flex min-h-[40px] w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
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

      {/* Compact Floating Action Buttons (Respects WCAG 44px touch targets & compact footprint) */}
      <div className="flex items-center gap-2.5">
        <a
          href={floatingWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Escribir por WhatsApp a Podología Nelly al ${CLINIC_INFO.whatsappDisplay}`}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#0E7490] px-4 py-3 text-sm font-bold text-white shadow-lg transition-colors duration-150 hover:bg-[#155E75] whitespace-nowrap"
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline tabular-nums">
            WhatsApp {CLINIC_INFO.whatsappDisplay}
          </span>
        </a>

        <button
          type="button"
          onClick={() => onToggle(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Cerrar asistente de preguntas frecuentes' : 'Abrir asistente de preguntas frecuentes'}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#C2185B] px-4 py-3 text-sm font-bold text-white shadow-lg transition-colors duration-150 hover:bg-[#9D174D] whitespace-nowrap"
        >
          {isOpen ? (
            <>
              <X className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Cerrar</span>
            </>
          ) : (
            <>
              <HelpCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Preguntas frecuentes</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
