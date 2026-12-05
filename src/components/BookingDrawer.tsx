import { useEffect, useRef, useState } from 'react';
import { Calendar, Trash2, X } from 'lucide-react';
import {
  buildAppointmentWhatsAppMessage,
  buildWhatsAppUrl,
  downloadCalendarIcs,
  type ConfirmedBooking,
} from '../utils/bookingUtils';
import { gsap, prefersReducedMotion } from '../utils/gsapConfig';
import BookingFlowPanel, { type BookingPreset } from './BookingFlowPanel';
import WhatsAppIcon from './WhatsAppIcon';

interface BookingDrawerProps {
  open: boolean;
  onClose: () => void;
  preset?: BookingPreset;
  savedBookings: ConfirmedBooking[];
  initialTab?: 'book' | 'saved';
  onBookingConfirmed: (booking: ConfirmedBooking) => void;
  onCancelBooking: (bookingId: string) => void;
}

export default function BookingDrawer({
  open,
  onClose,
  preset,
  savedBookings,
  initialTab = 'book',
  onBookingConfirmed,
  onCancelBooking,
}: BookingDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<'book' | 'saved'>(initialTab);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    if (!prefersReducedMotion() && panelRef.current && backdropRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.22, ease: 'power2.out' }
      );
      gsap.fromTo(
        panelRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.34, ease: 'power3.out', clearProps: 'transform' }
      );
    }

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Online Appointment Booking"
    >
      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={onClose}
        className="fixed inset-0 bg-[#171D1A]/45 backdrop-blur-[2px]"
      />

      {/* Slide-over Panel */}
      <div
        ref={panelRef}
        className="relative z-10 w-full max-w-[520px] h-full bg-[#FAFBF9] border-l border-[#DAE2DC] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#DAE2DC] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-editorial font-bold text-xl sm:text-2xl text-[#171D1A]">
              Book Your Visit
            </h2>
            <p className="text-xs text-[#525E57] mt-0.5">
              Quick 45-second booking · Instant WhatsApp confirmation
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="w-10 h-10 rounded-lg border border-[#DAE2DC] text-[#525E57] hover:text-[#171D1A] hover:bg-[#F2F5F2] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Optional Tab Bar when saved appointments exist */}
        {savedBookings.length > 0 && (
          <div className="px-4 sm:px-6 pt-4">
            <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#F2F5F2] border border-[#DAE2DC]">
              <button
                type="button"
                onClick={() => setTab('book')}
                className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  tab === 'book'
                    ? 'bg-[#FAFBF9] text-[#171D1A] shadow-xs'
                    : 'text-[#525E57] hover:text-[#171D1A]'
                }`}
              >
                New Appointment
              </button>
              <button
                type="button"
                onClick={() => setTab('saved')}
                className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  tab === 'saved'
                    ? 'bg-[#FAFBF9] text-[#171D1A] shadow-xs'
                    : 'text-[#525E57] hover:text-[#171D1A]'
                }`}
              >
                My Visits ({savedBookings.length})
              </button>
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 sm:py-6">
          {tab === 'book' ? (
            <BookingFlowPanel
              preset={preset}
              onBookingConfirmed={onBookingConfirmed}
              compact
            />
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-[#525E57]">
                Appointments saved on this device. Send any booking directly to our WhatsApp
                desk or add it to your calendar.
              </p>
              {savedBookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-xl border border-[#DAE2DC] bg-[#F2F5F2]/70 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-mono tabular-nums text-xs text-[#2D5A47] font-medium">
                        {b.reference} · {b.dateLabel} at {b.timeSlot}
                      </div>
                      <div className="font-semibold text-sm text-[#171D1A] mt-1">
                        {b.treatmentTitle}
                      </div>
                      <div className="text-xs text-[#525E57] mt-0.5">
                        {b.doctorName} · {b.patientName}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onCancelBooking(b.id)}
                      aria-label={`Cancel appointment ${b.reference}`}
                      className="p-2 rounded-md text-[#525E57] hover:text-[#9B2C2C] hover:bg-[#FDF2F2] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#DAE2DC]">
                    <a
                      href={buildWhatsAppUrl(buildAppointmentWhatsAppMessage(b))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#1D6F42] hover:bg-[#165934] rounded-md transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>Send to WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => downloadCalendarIcs(b)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#171D1A] bg-[#FAFBF9] border border-[#DAE2DC] rounded-md hover:bg-[#E7EDE8] transition-colors cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#2D5A47]" />
                      <span>.ics Calendar</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
