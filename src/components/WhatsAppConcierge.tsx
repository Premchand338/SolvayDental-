import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Calendar, Phone, Send, X } from 'lucide-react';
import { CLINIC_INFO, WHATSAPP_TOPICS } from '../data/dentalData';
import { buildWhatsAppUrl } from '../utils/bookingUtils';
import { gsap, prefersReducedMotion } from '../utils/gsapConfig';
import WhatsAppIcon from './WhatsAppIcon';

interface WhatsAppConciergeProps {
  onOpenBooking: () => void;
}

export default function WhatsAppConcierge({ onOpenBooking }: WhatsAppConciergeProps) {
  const [open, setOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || prefersReducedMotion() || !popoverRef.current) return;
    gsap.fromTo(
      popoverRef.current,
      { y: 14, opacity: 0, scale: 0.96 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.22,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );
  }, [open]);

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      customMessage.trim() ||
      'Hello Solvay Dental, I have a question and would like to speak with a coordinator.';
    const url = buildWhatsAppUrl(text);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
    setCustomMessage('');
    setOpen(false);
  };

  return (
    <>
      {/* Desktop & Tablet Floating WhatsApp Concierge */}
      <div className="hidden md:block fixed bottom-6 right-6 z-40">
        {open && (
          <div
            ref={popoverRef}
            role="dialog"
            aria-label="WhatsApp Patient Concierge"
            className="mb-3 w-[356px] max-w-[calc(100vw-2rem)] rounded-2xl border border-[#DAE2DC] bg-[#FAFBF9] shadow-xl overflow-hidden"
          >
            <div className="bg-[#2D5A47] text-white px-5 py-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">{CLINIC_INFO.coordinatorName}</div>
                <div className="text-xs text-white/80">
                  {CLINIC_INFO.coordinatorRole} · Replies in ~4 min
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp concierge"
                className="w-8 h-8 rounded-md hover:bg-white/15 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-2.5">
              <p className="text-xs text-[#525E57] px-1">
                Choose a topic to open a pre-filled WhatsApp chat:
              </p>

              {WHATSAPP_TOPICS.map((topic) => (
                <a
                  key={topic.id}
                  href={buildWhatsAppUrl(topic.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between gap-3 p-3 rounded-xl border border-[#DAE2DC] bg-[#F2F5F2]/70 hover:bg-[#E5EFE9] hover:border-[#1D6F42]/40 transition-colors"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#171D1A]">{topic.title}</div>
                    <div className="text-xs text-[#525E57]">{topic.subtitle}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#1D6F42] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}

              <form onSubmit={handleCustomSubmit} className="pt-2 flex items-center gap-2">
                <input
                  type="text"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Or type your own question..."
                  aria-label="Custom WhatsApp question"
                  className="flex-1 px-3 py-2 text-xs rounded-lg border border-[#DAE2DC] bg-[#FAFBF9] text-[#171D1A] placeholder:text-[#525E57]/60 focus:border-[#1D6F42]"
                />
                <button
                  type="submit"
                  aria-label="Send message on WhatsApp"
                  className="w-9 h-9 rounded-lg bg-[#1D6F42] hover:bg-[#165934] text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1D6F42] hover:bg-[#165934] text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span className="text-sm font-semibold whitespace-nowrap">Chat on WhatsApp</span>
        </button>
      </div>

      {/* Mobile Compact Sticky Conversion Bar (56px height — respects <=15% mobile sticky cap) */}
      <div
        role="region"
        aria-label="Quick clinic actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#FAFBF9]/95 backdrop-blur-md border-t border-[#DAE2DC] px-2.5 sm:px-3 flex items-center gap-1.5 sm:gap-2"
      >
        <button
          type="button"
          onClick={onOpenBooking}
          className="flex-1 h-10 sm:h-11 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F291E] text-white text-xs font-bold whitespace-nowrap cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5 text-[#6EE0A8] shrink-0" />
          <span>Book Visit</span>
        </button>

        <a
          href={buildWhatsAppUrl(
            'Hello Solvay Dental, I would like to ask a question or schedule an appointment.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-10 sm:h-11 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#15803D] text-white text-xs font-bold whitespace-nowrap"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          aria-label="Call Solvay Dental"
          className="w-10 h-10 sm:w-11 sm:h-11 inline-flex items-center justify-center rounded-lg border border-[#C6D4CC] bg-[#F1F5F3] text-[#0E1713] shrink-0"
        >
          <Phone className="w-4 h-4" />
        </a>
      </div>
    </>
  );
}
