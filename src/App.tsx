import { useCallback, useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';
import {
  type Clinician,
  type SpecialtyCategoryId,
  type TreatmentItem,
} from './data/dentalData';
import {
  buildAppointmentWhatsAppMessage,
  buildWhatsAppUrl,
  loadSavedBookings,
  saveBookings,
  type ConfirmedBooking,
} from './utils/bookingUtils';
import { ScrollTrigger } from './utils/gsapConfig';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TreatmentsSection from './components/TreatmentsSection';
import SmileStudioSection from './components/SmileStudioSection';
import CareJourneySection from './components/CareJourneySection';
import TeamAndProofSection from './components/TeamAndProofSection';
import ContactFaqSection from './components/ContactFaqSection';
import Footer from './components/Footer';
import BookingDrawer from './components/BookingDrawer';
import { type BookingPreset } from './components/BookingFlowPanel';
import WhatsAppConcierge from './components/WhatsAppConcierge';
import WhatsAppIcon from './components/WhatsAppIcon';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<SpecialtyCategoryId>('all');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'book' | 'saved'>('book');
  const [bookingPreset, setBookingPreset] = useState<BookingPreset | undefined>(undefined);
  const [savedBookings, setSavedBookings] = useState<ConfirmedBooking[]>([]);

  useEffect(() => {
    setSavedBookings(loadSavedBookings());
  }, []);

  // Refresh GSAP ScrollTrigger positions once layout settles after filtering
  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
    return () => window.clearTimeout(id);
  }, [activeCategory, savedBookings.length]);

  const openBookingDrawer = useCallback((preset?: BookingPreset) => {
    setBookingPreset(preset);
    setDrawerTab('book');
    setDrawerOpen(true);
  }, []);

  const handleBookTreatment = useCallback(
    (treatment: TreatmentItem) => {
      openBookingDrawer({
        specialtyId: treatment.category,
        treatmentTitle: treatment.title,
      });
    },
    [openBookingDrawer]
  );

  const handleBookDoctor = useCallback(
    (doctor: Clinician) => {
      openBookingDrawer({
        doctorId: doctor.id,
      });
    },
    [openBookingDrawer]
  );

  const handleBookingConfirmed = useCallback((booking: ConfirmedBooking) => {
    setSavedBookings((prev) => {
      const updated = [booking, ...prev];
      saveBookings(updated);
      return updated;
    });
  }, []);

  const handleCancelBooking = useCallback((bookingId: string) => {
    setSavedBookings((prev) => {
      const updated = prev.filter((item) => item.id !== bookingId);
      saveBookings(updated);
      return updated;
    });
  }, []);

  const latestBooking = savedBookings[0];

  return (
    <div className="min-h-screen bg-[#FAFBF9] text-[#171D1A] flex flex-col">
      <Header onOpenBooking={() => openBookingDrawer()} />

      {/* Returning-Patient Saved Visit Receipt Strip (only shown after a confirmed booking) */}
      {latestBooking && (
        <div className="bg-[#E5EFE9] border-b border-[#DAE2DC]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[#171D1A]">
              <Calendar className="w-4 h-4 text-[#2D5A47] shrink-0" />
              <span className="font-semibold">Upcoming visit:</span>
              <span>{latestBooking.treatmentTitle}</span>
              <span aria-hidden="true" className="text-[#525E57]">·</span>
              <span className="font-mono tabular-nums text-[#2D5A47]">
                {latestBooking.dateLabel}, {latestBooking.timeSlot}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={buildWhatsAppUrl(buildAppointmentWhatsAppMessage(latestBooking))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#1D6F42] hover:text-[#165934] whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                <span>Send to WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setDrawerTab('saved');
                  setDrawerOpen(true);
                }}
                className="font-medium text-[#171D1A] underline underline-offset-4 hover:text-[#2D5A47] whitespace-nowrap cursor-pointer"
              >
                Manage ({savedBookings.length})
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        <HeroSection
          onOpenBooking={(preset) =>
            openBookingDrawer(
              preset
                ? {
                    specialtyId: preset.specialtyId as Exclude<SpecialtyCategoryId, 'all'>,
                    treatmentTitle: preset.treatmentTitle,
                  }
                : undefined
            )
          }
        />

        <TreatmentsSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onBookTreatment={handleBookTreatment}
        />

        <SmileStudioSection
          onOpenBooking={(preset) => openBookingDrawer(preset)}
        />

        <CareJourneySection onOpenBooking={() => openBookingDrawer()} />

        <TeamAndProofSection onBookDoctor={handleBookDoctor} />

        <ContactFaqSection onBookingConfirmed={handleBookingConfirmed} />
      </main>

      <Footer onOpenBooking={() => openBookingDrawer()} />

      <BookingDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        preset={bookingPreset}
        savedBookings={savedBookings}
        initialTab={drawerTab}
        onBookingConfirmed={handleBookingConfirmed}
        onCancelBooking={handleCancelBooking}
      />

      <WhatsAppConcierge onOpenBooking={() => openBookingDrawer()} />
    </div>
  );
}
