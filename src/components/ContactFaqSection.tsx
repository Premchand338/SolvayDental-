import { useEffect, useRef, useState } from 'react';
import {
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Copy,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CLINIC_INFO, FAQ_ITEMS } from '../data/dentalData';
import { buildWhatsAppUrl, type ConfirmedBooking } from '../utils/bookingUtils';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../utils/gsapConfig';
import BookingFlowPanel from './BookingFlowPanel';
import { SectionEquipmentArt } from './ClinicalEquipmentArt';
import WhatsAppIcon from './WhatsAppIcon';

interface ContactFaqSectionProps {
  onBookingConfirmed: (booking: ConfirmedBooking) => void;
}

export default function ContactFaqSection({ onBookingConfirmed }: ContactFaqSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [mobileTab, setMobileTab] = useState<'book' | 'info' | 'faq'>('book');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.faq-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.faq-block',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const targets = sectionRef.current.querySelectorAll('.contact-reveal, .faq-reveal');
    if (targets.length > 0) {
      if (prefersReducedMotion()) {
        gsap.set(targets, { opacity: 1, y: 0, clearProps: 'transform,opacity' });
      } else {
        gsap.fromTo(
          targets,
          { y: 10, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            duration: 0.32,
            stagger: 0.04,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }
    ScrollTrigger.refresh();
  }, [mobileTab]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${CLINIC_INFO.addressLine1}, ${CLINIC_INFO.addressLine2}`
      );
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      // Ignore clipboard restriction
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-10 sm:py-16 lg:py-24 border-t border-[#C6D4CC] bg-white"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8 lg:space-y-20">
        {/* Mobile 1-Tap Switcher: Book Online | Location & Hours | FAQs */}
        <div
          role="tablist"
          aria-label="Contact and booking view"
          className="lg:hidden grid grid-cols-3 gap-1.5 bg-[#F1F5F3] p-1.5 rounded-xl border border-[#C6D4CC]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'book'}
            onClick={() => setMobileTab('book')}
            className={`py-2.5 px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              mobileTab === 'book'
                ? 'bg-[#0F291E] text-[#6EE0A8]'
                : 'text-[#394841] hover:text-[#0E1713]'
            }`}
          >
            Book Online
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'info'}
            onClick={() => setMobileTab('info')}
            className={`py-2.5 px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              mobileTab === 'info'
                ? 'bg-[#0F291E] text-[#6EE0A8]'
                : 'text-[#394841] hover:text-[#0E1713]'
            }`}
          >
            Clinic Info
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'faq'}
            onClick={() => setMobileTab('faq')}
            className={`py-2.5 px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              mobileTab === 'faq'
                ? 'bg-[#0F291E] text-[#6EE0A8]'
                : 'text-[#394841] hover:text-[#0E1713]'
            }`}
          >
            Quick FAQs
          </button>
        </div>

        {/* Top Row: Clear Contact Info + Embedded Online Appointment System */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Clear Contact Information & Clinic Logistics */}
          <div
            className={`lg:col-span-5 space-y-6 lg:space-y-8 ${
              mobileTab === 'info' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="contact-reveal space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-[#14533C] font-semibold inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Contact &amp; Easy Booking</span>
                </p>
                <SectionEquipmentArt variant="clinic-mirror" className="hidden sm:inline-flex" />
              </div>
              <h2 className="font-editorial font-bold text-[clamp(1.85rem,3.2vw,2.65rem)] leading-[1.12] tracking-[-0.025em] text-[#0E1713]">
                Fast Replies. Zero Waiting.
              </h2>
              <p className="text-sm font-semibold text-[#394841]">
                Book online or WhatsApp {CLINIC_INFO.coordinatorName} for fees &amp; same-day slots.
              </p>
            </div>

            {/* High-Contrast Structured Contact Directory */}
            <div className="contact-reveal rounded-2xl border border-[#C6D4CC] bg-[#F1F5F3] divide-y divide-[#C6D4CC] overflow-hidden shadow-xs">
              <div className="p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-lg bg-[#0F291E] text-[#6EE0A8] inline-flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-[#394841]">Clinic Address</div>
                    <div className="text-sm font-bold text-[#0E1713] mt-0.5">
                      {CLINIC_INFO.addressLine1}
                    </div>
                    <div className="text-sm text-[#394841]">{CLINIC_INFO.addressLine2}</div>
                    <a
                      href={CLINIC_INFO.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-1.5 text-xs font-bold text-[#14533C] hover:text-[#0E1713] transition-colors"
                    >
                      Get Google Maps directions (2 min from Metro) →
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E1713] bg-white border border-[#C6D4CC] hover:bg-[#EAF0EC] px-2.5 py-1.5 rounded-md transition-colors shrink-0 cursor-pointer"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#E2F2E9] text-[#14533C] inline-flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-[#394841]">Direct Phone</div>
                    <a
                      href={`tel:${CLINIC_INFO.phoneRaw}`}
                      className="font-mono tabular-nums text-sm font-bold text-[#0E1713] hover:text-[#14533C] transition-colors mt-0.5 block"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-lg bg-[#E2F2E9] text-[#14533C] inline-flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#394841]">Patient Desk</div>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="text-sm font-semibold text-[#0E1713] hover:text-[#14533C] transition-colors mt-0.5 block break-all sm:break-normal"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="p-5 space-y-2.5">
                <div className="text-xs font-semibold text-[#394841] inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#14533C]" />
                  <span>Opening Hours</span>
                </div>
                {CLINIC_INFO.hours.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between text-sm gap-4"
                  >
                    <span className="font-medium text-[#0E1713]">{row.days}</span>
                    <span className="font-mono tabular-nums font-medium text-[#394841]">
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* High-Contrast Dark WhatsApp Conversion Strip */}
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0F291E] text-white">
                <div>
                  <div className="text-sm font-bold text-white">
                    Prefer chatting on WhatsApp?
                  </div>
                  <div className="text-xs text-[#B8D1C4] mt-0.5">
                    {CLINIC_INFO.coordinatorName} replies in 3–5 minutes during clinic hours.
                  </div>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    'Hi Solvay Dental, I want to chat with your coordinator about booking an appointment.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Inline Online Appointment System */}
          <div
            className={`contact-reveal lg:col-span-7 rounded-2xl border-2 border-[#0F291E]/15 bg-[#F5F8F6] p-5 sm:p-8 shadow-sm ${
              mobileTab === 'book' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="mb-6 pb-5 border-b border-[#C6D4CC] flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="font-editorial font-bold text-2xl sm:text-[26px] text-[#0E1713] inline-flex items-center gap-2">
                  <CalendarCheck className="w-6 h-6 text-[#14533C] shrink-0" />
                  <span>Book your appointment online</span>
                </h3>
                <p className="text-sm text-[#394841] mt-1">
                  Open Mon–Sun · No login needed · Instant WhatsApp confirmation
                </p>
              </div>
              <span className="font-mono tabular-nums text-xs font-semibold text-[#14533C]">
                Takes 45 sec
              </span>
            </div>

            <BookingFlowPanel onBookingConfirmed={onBookingConfirmed} />
          </div>
        </div>

        {/* Bottom Row: Frequently Asked Questions & Transparent Care Policies */}
        <div
          className={`faq-block lg:pt-14 lg:border-t lg:border-[#C6D4CC] grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 ${
            mobileTab === 'faq' ? 'grid' : 'hidden lg:grid'
          }`}
        >
          <div className="faq-reveal lg:col-span-4">
            <p className="text-sm text-[#14533C] font-semibold mb-2.5 inline-flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>Common Questions</span>
            </p>
            <h3 className="font-editorial font-bold text-2xl sm:text-3xl text-[#0E1713] leading-snug">
              Quick Answers.
            </h3>
            <p className="mt-2.5 text-sm font-semibold text-[#394841]">
              Questions on pain or ₹ pricing? Ask on WhatsApp.
            </p>
            <a
              href={buildWhatsAppUrl(
                'Hi Solvay Dental, I have a quick question before booking my appointment.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#C6D4CC] border-t border-b border-[#C6D4CC]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="faq-reveal py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div>
                      <span className="text-xs font-semibold text-[#14533C] block mb-1">
                        {item.category}
                      </span>
                      <span className="font-editorial font-bold text-lg sm:text-xl text-[#0E1713] group-hover:text-[#14533C] transition-colors">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-lg inline-flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#0F291E] text-[#6EE0A8]'
                          : 'bg-[#F1F5F3] text-[#394841] group-hover:bg-[#E2F2E9]'
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3.5 pr-10 text-sm sm:text-[15px] text-[#394841] leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
