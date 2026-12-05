import { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  Languages,
  Star,
  Stethoscope,
} from 'lucide-react';
import { CLINICIANS, PATIENT_REVIEWS, type Clinician } from '../data/dentalData';
import { buildWhatsAppUrl } from '../utils/bookingUtils';
import { gsap, prefersReducedMotion } from '../utils/gsapConfig';
import { SectionEquipmentArt } from './ClinicalEquipmentArt';
import ResilientImage from './ResilientImage';
import WhatsAppIcon from './WhatsAppIcon';

interface TeamAndProofSectionProps {
  onBookDoctor: (doctor: Clinician) => void;
}

export default function TeamAndProofSection({ onBookDoctor }: TeamAndProofSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.doctors-head-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.doctor-card-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.doctors-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.reviews-head-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.reviews-header',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.review-card-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.reviews-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="doctors"
      ref={sectionRef}
      className="py-10 sm:py-16 lg:py-24 border-t border-[#C6D4CC] bg-[#F1F5F3]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Clinical Specialists Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6 mb-6 sm:mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="doctors-head-reveal text-xs sm:text-sm text-[#14533C] font-semibold mb-1.5 sm:mb-2.5 inline-flex items-center gap-1.5">
              <Stethoscope className="w-4 h-4 shrink-0" />
              <span>Meet Our Dental Specialists</span>
            </p>
            <h2 className="doctors-head-reveal font-editorial font-bold text-[clamp(1.7rem,3.2vw,2.7rem)] leading-[1.12] tracking-[-0.025em] text-[#0E1713]">
              MDS Specialists. Gentle Hands.
            </h2>
          </div>
          <div className="doctors-head-reveal flex flex-col lg:items-end gap-2">
            <SectionEquipmentArt variant="sterile-caliper" className="hidden sm:inline-flex" />
            <p className="text-xs sm:text-sm font-semibold text-[#14533C] max-w-sm lg:text-right">
              Root canals, implants, aligners &amp; kids care—all under one roof.
            </p>
          </div>
        </div>

        {/* Mobile Swipe Hint */}
        <div className="md:hidden mb-3 text-xs font-mono font-semibold text-[#14533C]">
          Swipe {CLINICIANS.length} specialists →
        </div>

        {/* Clinician Cards (Horizontal Swipe on Mobile / 2-Col Tablet / 3-Col Desktop) */}
        <div className="doctors-grid flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
          {CLINICIANS.map((doc) => (
            <article
              key={doc.id}
              className="doctor-card-reveal group rounded-2xl border border-[#C6D4CC] bg-white overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#0F291E] transition-all duration-200 w-[84vw] sm:w-[64vw] max-w-[330px] md:w-auto md:max-w-none shrink-0 snap-start min-w-0"
            >
              <div>
                <div className="aspect-[4/3] md:aspect-[3/4] overflow-hidden bg-[#DCE6E0] relative">
                  <ResilientImage
                    src={doc.image}
                    alt={`${doc.name}, ${doc.role} at Solvay Dental`}
                    fallbackLabel={doc.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A1A13]/85 to-transparent flex items-end p-5">
                    <span className="font-mono tabular-nums text-xs font-medium text-white inline-flex items-center gap-1.5">
                      <CalendarClock className="w-3.5 h-3.5 text-[#6EE0A8] shrink-0" />
                      <span>Next opening: {doc.nextAvailable}</span>
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs text-[#14533C] font-semibold">{doc.role}</p>
                  <h3 className="font-editorial font-bold text-2xl text-[#0E1713] mt-1">
                    {doc.name}
                  </h3>
                  <p className="text-xs text-[#394841] mt-1.5 inline-flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-[#14533C] shrink-0" />
                    <span>{doc.credentials}</span>
                  </p>

                  <p className="mt-4 text-sm text-[#394841] leading-relaxed">{doc.bio}</p>

                  <div className="mt-4 pt-4 border-t border-[#D6E1DB] space-y-2 text-xs text-[#394841]">
                    <div>
                      <span className="font-semibold text-[#0E1713]">Focus: </span>
                      {doc.specialties.join(' · ')}
                    </div>
                    <div className="inline-flex items-center gap-1.5">
                      <Languages className="w-3.5 h-3.5 text-[#14533C] shrink-0" />
                      <span>{doc.languages}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onBookDoctor(doc)}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-white bg-[#0F291E] hover:bg-[#14533C] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Book {doc.name.split(' ')[1]}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#6EE0A8] shrink-0" />
                </button>

                <a
                  href={buildWhatsAppUrl(doc.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Adjacent Patient Stories & Verified Outcomes */}
        <div className="mt-10 sm:mt-16 lg:mt-20 pt-8 sm:pt-14 border-t border-[#C6D4CC]">
          <div className="reviews-header flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-5 sm:mb-10">
            <div>
              <p className="reviews-head-reveal text-xs sm:text-sm text-[#14533C] font-semibold mb-1.5 inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-[#15803D] text-[#15803D] shrink-0" />
                <span>Real Patient Reviews</span>
              </p>
              <h3 className="reviews-head-reveal font-editorial font-bold text-xl sm:text-3xl text-[#0E1713]">
                Trusted by Bengaluru Families.
              </h3>
            </div>
            <p className="reviews-head-reveal font-mono tabular-nums text-xs sm:text-sm font-semibold text-[#0E1713]">
              4.9 / 5.0 rating · 1,200+ happy patients
            </p>
          </div>

          <div className="reviews-grid flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
            {PATIENT_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="review-card-reveal rounded-2xl border border-[#C6D4CC] bg-white p-5 sm:p-7 flex flex-col justify-between shadow-xs w-[84vw] sm:w-[64vw] max-w-[330px] md:w-auto md:max-w-none shrink-0 snap-start min-w-0"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#394841] mb-4">
                    <span className="font-semibold text-[#14533C]">{review.procedure}</span>
                    <span className="inline-flex items-center gap-0.5 text-[#15803D]" aria-label="5 out of 5 stars">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </span>
                  </div>

                  <blockquote className="text-sm sm:text-[15px] leading-relaxed text-[#0E1713]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-5 border-t border-[#D6E1DB]">
                  <p className="text-xs font-semibold text-[#15803D] mb-2.5 inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{review.outcome}</span>
                  </p>
                  <div className="text-sm font-bold text-[#0E1713]">
                    {review.patientName}
                  </div>
                  <div className="text-xs text-[#394841]">
                    {review.roleAndCity} · Treated by {review.clinician}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
