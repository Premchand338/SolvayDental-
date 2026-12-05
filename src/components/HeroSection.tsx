import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Zap,
} from 'lucide-react';
import { CLINIC_INFO, HERO_IMAGE } from '../data/dentalData';
import { buildWhatsAppUrl } from '../utils/bookingUtils';
import { gsap, prefersReducedMotion, useMagneticHover } from '../utils/gsapConfig';
import { HangingDentalTorch } from './ClinicalEquipmentArt';
import ResilientImage from './ResilientImage';
import WhatsAppIcon from './WhatsAppIcon';

interface HeroSectionProps {
  onOpenBooking: (preset?: { specialtyId?: string; treatmentTitle?: string }) => void;
}

const KEY_HIGHLIGHTS = [
  'Single-Sitting Painless Root Canals',
  'Permanent Fixed Dental Implants',
  'Invisible Clear Aligners & Veneers',
  'Same-Day Toothache Relief',
];

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const bookBtnRef = useRef<HTMLButtonElement>(null);
  const waBtnRef = useRef<HTMLAnchorElement>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useMagneticHover(bookBtnRef, 0.2);
  useMagneticHover(waBtnRef, 0.16);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-media-frame', {
        scale: 1.03,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (imageWrapRef.current) {
        gsap.to('.hero-parallax-img', {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
      gsap.from('.hero-contact-strip', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.hero-contact-strip',
          start: 'top 92%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-x-clip bg-white pt-5 pb-8 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-20"
    >
      {/* Hanging Big Dentist Torch Overhead Operating Lamp Visual Metaphor */}
      <HangingDentalTorch />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch">
          {/* Left Priority-First Hierarchy Column */}
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-between py-1 lg:py-4">
            <div>
              {/* Level 3: Quiet Credibility Kicker */}
              <p className="hero-reveal pr-16 sm:pr-24 lg:pr-0 text-xs sm:text-sm font-semibold text-[#14533C] mb-3 sm:mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>Indiranagar, Bengaluru</span>
                </span>
                <span aria-hidden="true" className="text-[#C6D4CC]">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>IDA Certified Clinic</span>
                </span>
              </p>

              {/* Level 1: Dominant Focus Headline */}
              <h1 className="hero-reveal font-editorial font-bold text-[clamp(2rem,5.5vw,3.65rem)] leading-[1.08] tracking-[-0.025em] text-[#0E1713] max-w-xl">
                Painless Dental Care.{' '}
                <span className="text-[#14533C]">Zero Fear.</span>
              </h1>

              {/* Level 2: Scannable Bold Core Offerings (No filler paragraph) */}
              <ul className="hero-reveal mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 sm:gap-y-2.5">
                {KEY_HIGHLIGHTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-xs sm:text-[15px] font-semibold text-[#0E1713]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Level 1 Action: High-Contrast Dual Conversion CTAs */}
              <div className="hero-reveal mt-6 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
                <button
                  ref={bookBtnRef}
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-[15px] font-bold text-white bg-[#0F291E] hover:bg-[#14533C] rounded-lg shadow-sm transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-[#6EE0A8] shrink-0" />
                  <span>Book in 45 Sec</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <a
                  ref={waBtnRef}
                  href={buildWhatsAppUrl(
                    'Hi Solvay Dental, I have a quick question and would like to check available appointment slots.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 text-xs sm:text-[15px] font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg shadow-sm transition-colors duration-200 whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Now</span>
                </a>
              </div>
            </div>

            {/* Level 2 Proof Bar: 3 Bold Scannable Metrics */}
            <div className="hero-reveal mt-6 sm:mt-10 pt-5 sm:pt-6 border-t border-[#C6D4CC] grid grid-cols-3 gap-2 sm:gap-6">
              <div className="min-w-0">
                <div className="flex items-center gap-1 sm:gap-1.5 font-mono tabular-nums text-base sm:text-xl lg:text-2xl font-bold text-[#0E1713]">
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#15803D] fill-[#15803D] shrink-0" />
                  <span>{CLINIC_INFO.ratingScore}</span>
                </div>
                <div className="text-[11px] sm:text-sm font-medium text-[#394841] mt-0.5 truncate">
                  1,200+ Patients
                </div>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1 sm:gap-1.5 font-mono tabular-nums text-base sm:text-xl lg:text-2xl font-bold text-[#0E1713]">
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#14533C] shrink-0" />
                  <span>3–5 min</span>
                </div>
                <div className="text-[11px] sm:text-sm font-medium text-[#394841] mt-0.5 truncate">
                  WhatsApp Reply
                </div>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1 sm:gap-1.5 font-mono tabular-nums text-base sm:text-xl lg:text-2xl font-bold text-[#0E1713]">
                  <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#15803D] shrink-0" />
                  <span>Same-Day</span>
                </div>
                <div className="text-[11px] sm:text-sm font-medium text-[#394841] mt-0.5 truncate">
                  Pain Relief Slots
                </div>
              </div>
            </div>
          </div>

          {/* Right Architectural Media Column */}
          <div
            ref={imageWrapRef}
            className="hero-media-frame lg:col-span-6 relative rounded-2xl overflow-hidden bg-[#0F291E] border border-[#C6D4CC] h-[240px] sm:h-[380px] lg:h-auto lg:min-h-[520px] shadow-md"
          >
            <ResilientImage
              src={HERO_IMAGE}
              alt="Clean, bright modern dental treatment room at Solvay Dental"
              loading="eager"
              fallbackLabel="Solvay Dental Treatment Room"
              className="hero-parallax-img w-full h-full lg:h-[108%] object-cover object-center -mt-[2%]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1A13]/92 via-[#0A1A13]/50 to-transparent p-4 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-3">
              <div className="text-white">
                <p className="text-xs sm:text-sm font-bold tracking-wide flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#6EE0A8] shrink-0" />
                  <span>100% Sterilised · 3D Digital Clinic</span>
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-white/85 mt-0.5 sm:mt-1">
                  100 Feet Road, Indiranagar · Private Calm Suites
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    specialtyId: 'emergency',
                    treatmentTitle: 'Same-Day Toothache & Broken Tooth',
                  })
                }
                className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 text-xs font-bold text-[#0B1D16] bg-[#6EE0A8] hover:bg-[#8BE8BA] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>Toothache? Book Today</span>
              </button>
            </div>
          </div>
        </div>

        {/* High-Contrast Deep Forest Quick Contact Strip (compact 2x2 on mobile, 4-col on desktop) */}
        <div className="hero-contact-strip mt-6 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 rounded-2xl bg-[#0F291E] text-white border border-[#1E4435] divide-x divide-y lg:divide-y-0 divide-[#1E4435] shadow-md overflow-hidden">
          <div className="min-w-0 p-3 sm:p-5 flex flex-col justify-between gap-1.5 sm:gap-2">
            <span className="text-[11px] sm:text-xs font-semibold text-[#A9C4B7] inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#6EE0A8] shrink-0" />
              <span>Call Direct</span>
            </span>
            <div className="flex items-center justify-between gap-1.5 min-w-0">
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="font-mono tabular-nums text-[11px] sm:text-[15px] font-bold text-white hover:text-[#6EE0A8] transition-colors truncate"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="Copy clinic phone number"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#D6E8DF] hover:text-white transition-colors px-2 py-1 rounded-md bg-white/10 hover:bg-white/15 shrink-0 cursor-pointer"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#6EE0A8]" />
                    <span className="hidden sm:inline">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="p-3.5 sm:p-5 flex flex-col justify-between gap-1.5 sm:gap-2">
            <span className="text-[11px] sm:text-xs font-semibold text-[#A9C4B7] inline-flex items-center gap-1.5">
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#6EE0A8]" />
              <span>WhatsApp Desk</span>
            </span>
            <a
              href={buildWhatsAppUrl(
                'Hi Sneha at Solvay Dental, I have a question about booking an appointment.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-bold text-[#6EE0A8] hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Message {CLINIC_INFO.coordinatorName}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div className="p-3.5 sm:p-5 flex flex-col justify-between gap-1.5 sm:gap-2">
            <span className="text-[11px] sm:text-xs font-semibold text-[#A9C4B7] inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#6EE0A8]" />
              <span>Open 7 Days</span>
            </span>
            <p className="font-mono tabular-nums text-xs sm:text-sm font-bold text-white">
              Mon–Sat 9–8:30 · Sun 10–2
            </p>
          </div>

          <div className="p-3.5 sm:p-5 flex flex-col justify-between gap-1.5 sm:gap-2">
            <span className="text-[11px] sm:text-xs font-semibold text-[#A9C4B7] inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#6EE0A8]" />
              <span>Location</span>
            </span>
            <a
              href={CLINIC_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-bold text-white hover:text-[#6EE0A8] transition-colors"
            >
              100 Ft Rd · Indiranagar Metro
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
