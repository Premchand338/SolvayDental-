import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import {
  Activity,
  ArrowUpRight,
  Baby,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartPulse,
  LayoutGrid,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  SPECIALTY_TABS,
  TREATMENTS,
  type SpecialtyCategoryId,
  type TreatmentItem,
} from '../data/dentalData';
import { buildWhatsAppUrl } from '../utils/bookingUtils';
import { gsap, prefersReducedMotion } from '../utils/gsapConfig';
import { SectionEquipmentArt } from './ClinicalEquipmentArt';
import ServiceGraphic from './ServiceGraphic';
import WhatsAppIcon from './WhatsAppIcon';

interface TreatmentsSectionProps {
  activeCategory: SpecialtyCategoryId;
  onCategoryChange: (cat: SpecialtyCategoryId) => void;
  onBookTreatment: (treatment: TreatmentItem) => void;
}

const TAB_ICONS: Record<SpecialtyCategoryId, ComponentType<{ className?: string }>> = {
  all: LayoutGrid,
  preventive: Sparkles,
  cosmetic: Smile,
  implants: Shield,
  orthodontics: SlidersHorizontal,
  restorative: HeartPulse,
  periodontics: Activity,
  pediatric: Baby,
  emergency: Zap,
};

export default function TreatmentsSection({
  activeCategory,
  onCategoryChange,
  onBookTreatment,
}: TreatmentsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredTreatments = useMemo(() => {
    if (activeCategory === 'all') return TREATMENTS;
    return TREATMENTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.treatments-head-reveal', {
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

      gsap.from('.treatment-card', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const prevCategoryRef = useRef<SpecialtyCategoryId>(activeCategory);

  useEffect(() => {
    if (prevCategoryRef.current === activeCategory) return;
    prevCategoryRef.current = activeCategory;

    if (prefersReducedMotion() || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.treatment-card');
    if (cards.length === 0) return;

    gsap.killTweensOf(cards);
    gsap.fromTo(
      cards,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.42,
        stagger: 0.045,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );
  }, [activeCategory]);

  const handleCardEnter = (el: HTMLElement, id: string) => {
    setHoveredId(id);
    if (prefersReducedMotion()) return;

    const accent = el.querySelector('.card-top-accent');
    const graphic = el.querySelector('.service-graphic-shell');
    const catIcon = el.querySelector('.card-cat-icon');
    const fee = el.querySelector('.card-fee-tag');
    const arrow = el.querySelector('.card-cta-arrow');

    gsap.to(el, {
      y: -6,
      scale: 1.008,
      borderColor: '#0F291E',
      boxShadow:
        '0 18px 34px -14px rgba(15, 41, 30, 0.16), 0 6px 14px -6px rgba(15, 41, 30, 0.08)',
      duration: 0.34,
      ease: 'power3.out',
      overwrite: 'auto',
    });

    if (accent) {
      gsap.to(accent, {
        scaleX: 1,
        opacity: 1,
        duration: 0.36,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    if (graphic) {
      gsap.to(graphic, {
        y: -2,
        scale: 1.015,
        duration: 0.36,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    if (catIcon) {
      gsap.to(catIcon, {
        scale: 1.18,
        rotation: -6,
        duration: 0.3,
        ease: 'back.out(2.2)',
        overwrite: 'auto',
      });
    }

    if (fee) {
      gsap.to(fee, {
        x: -2,
        color: '#14533C',
        duration: 0.25,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }

    if (arrow) {
      gsap.to(arrow, {
        x: 2.5,
        y: -2.5,
        duration: 0.28,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const handleCardLeave = (el: HTMLElement) => {
    setHoveredId(null);
    if (prefersReducedMotion()) return;

    const accent = el.querySelector('.card-top-accent');
    const graphic = el.querySelector('.service-graphic-shell');
    const catIcon = el.querySelector('.card-cat-icon');
    const fee = el.querySelector('.card-fee-tag');
    const arrow = el.querySelector('.card-cta-arrow');

    gsap.to(el, {
      y: 0,
      scale: 1,
      borderColor: '#C6D4CC',
      boxShadow: '0 1px 2px 0 rgba(15, 41, 30, 0.05)',
      duration: 0.32,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    if (accent) {
      gsap.to(accent, {
        scaleX: 0,
        opacity: 0,
        duration: 0.28,
        ease: 'power2.inOut',
        overwrite: 'auto',
      });
    }

    if (graphic) {
      gsap.to(graphic, {
        y: 0,
        scale: 1,
        duration: 0.32,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }

    if (catIcon) {
      gsap.to(catIcon, {
        scale: 1,
        rotation: 0,
        duration: 0.28,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }

    if (fee) {
      gsap.to(fee, {
        x: 0,
        color: '#0E1713',
        duration: 0.24,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }

    if (arrow) {
      gsap.to(arrow, {
        x: 0,
        y: 0,
        duration: 0.24,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const handleCardPress = (el: HTMLElement, id: string, pressed: boolean) => {
    if (prefersReducedMotion()) return;
    gsap.to(el, {
      scale: pressed ? 0.994 : hoveredId === id ? 1.008 : 1,
      duration: 0.14,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleTabHover = (el: HTMLElement, entering: boolean) => {
    if (prefersReducedMotion()) return;
    const icon = el.querySelector('.tab-cat-icon');

    gsap.to(el, {
      y: entering ? -2 : 0,
      duration: 0.24,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    if (icon) {
      gsap.to(icon, {
        scale: entering ? 1.15 : 1,
        rotation: entering ? -5 : 0,
        duration: 0.24,
        ease: entering ? 'back.out(2)' : 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const scrollMobileCarousel = (dir: -1 | 1) => {
    if (!gridRef.current) return;
    gridRef.current.scrollBy({ left: dir * 310, behavior: 'smooth' });
  };

  return (
    <section
      id="treatments"
      ref={sectionRef}
      className="py-10 sm:py-16 lg:py-24 border-t border-[#C6D4CC] bg-[#F1F5F3]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="treatments-head-reveal text-xs sm:text-sm text-[#14533C] font-bold uppercase tracking-wider mb-1.5 sm:mb-2 inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>All Dental Treatments</span>
            </p>
            <h2 className="treatments-head-reveal font-editorial font-bold text-[clamp(1.7rem,3.1vw,2.6rem)] leading-[1.12] tracking-[-0.02em] text-[#0E1713]">
              Clear Treatments. Upfront ₹ Prices.
            </h2>
          </div>
          <div className="treatments-head-reveal flex flex-col sm:items-end gap-2">
            <SectionEquipmentArt variant="instruments-tray" className="hidden sm:inline-flex" />
            <p className="text-xs sm:text-sm font-semibold text-[#394841]">
              Tap a specialty · Book or WhatsApp directly
            </p>
          </div>
        </div>

        {/* High-Contrast Interactive Specialty Filter Tabs with Icons */}
        <div
          role="tablist"
          aria-label="Filter dental treatments by specialty"
          className="treatments-head-reveal flex items-center gap-2 overflow-x-auto pb-3 mb-5 sm:mb-8 border-b border-[#C6D4CC]"
        >
          {SPECIALTY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            const Icon = TAB_ICONS[tab.id];
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onCategoryChange(tab.id)}
                onMouseEnter={(e) => handleTabHover(e.currentTarget, true)}
                onMouseLeave={(e) => handleTabHover(e.currentTarget, false)}
                className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer will-change-transform ${
                  isActive
                    ? 'bg-[#0F291E] text-white border-[#0F291E] shadow-xs'
                    : 'bg-white text-[#394841] border-[#C6D4CC] hover:text-[#0E1713] hover:border-[#0F291E]/40'
                }`}
              >
                <Icon
                  className={`tab-cat-icon w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
                    isActive ? 'text-[#6EE0A8]' : 'text-[#14533C]'
                  }`}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile Swipe Controls Bar */}
        {filteredTreatments.length > 1 && (
          <div className="md:hidden flex items-center justify-between gap-3 mb-3 text-xs font-semibold text-[#394841]">
            <span className="font-mono tabular-nums text-[#14533C]">
              Swipe {filteredTreatments.length} treatments →
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollMobileCarousel(-1)}
                aria-label="Previous treatments"
                className="w-8 h-8 rounded-lg bg-white border border-[#C6D4CC] text-[#0E1713] inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobileCarousel(1)}
                aria-label="Next treatments"
                className="w-8 h-8 rounded-lg bg-[#0F291E] text-[#6EE0A8] inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Horizontal Snap Carousel on Mobile / Crisp Bento Grid on Tablet+ */}
        <div
          ref={gridRef}
          className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0"
        >
          {filteredTreatments.map((item, idx) => {
            const isSpanTwo = activeCategory === 'all' && idx === 0;
            const CategoryIcon = TAB_ICONS[item.category];
            return (
              <article
                key={item.id}
                onMouseEnter={(e) => handleCardEnter(e.currentTarget, item.id)}
                onMouseLeave={(e) => handleCardLeave(e.currentTarget)}
                onFocus={(e) => handleCardEnter(e.currentTarget, item.id)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    handleCardLeave(e.currentTarget);
                  }
                }}
                onPointerDown={(e) => handleCardPress(e.currentTarget, item.id, true)}
                onPointerUp={(e) => handleCardPress(e.currentTarget, item.id, false)}
                onPointerCancel={(e) => handleCardLeave(e.currentTarget)}
                className={`treatment-card group relative overflow-hidden flex flex-col justify-between rounded-xl border border-[#C6D4CC] bg-white p-5 sm:p-6 shadow-xs will-change-transform w-[86vw] sm:w-[68vw] max-w-[340px] md:w-auto md:max-w-none shrink-0 snap-start min-w-0 ${
                  isSpanTwo ? 'lg:col-span-2' : ''
                }`}
              >
                {/* GSAP-driven razor-thin clinical focus bar */}
                <span
                  aria-hidden="true"
                  className="card-top-accent pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#0F291E] via-[#15803D] to-[#6EE0A8] origin-center opacity-0"
                  style={{ transform: 'scaleX(0)' }}
                />

                <div>
                  {/* Coded GSAP Animated Service Graphic */}
                  <ServiceGraphic
                    serviceId={item.id}
                    isHovered={hoveredId === item.id}
                  />

                  {/* Crisp unboxed metadata with category icon */}
                  <div className="flex items-center justify-between gap-4 text-xs text-[#394841] mb-3">
                    <div className="flex items-center gap-2 min-w-0 font-semibold">
                      <CategoryIcon className="card-cat-icon w-3.5 h-3.5 text-[#14533C] shrink-0" />
                      <span className="font-mono tabular-nums text-[#14533C]">
                        {item.code}.
                      </span>
                      <span className="truncate">{item.categoryLabel}</span>
                    </div>
                    <span className="card-fee-tag font-mono tabular-nums text-[#0E1713] font-semibold whitespace-nowrap shrink-0">
                      {item.startingFee}
                    </span>
                  </div>

                  <h3 className="font-editorial font-bold text-lg sm:text-[20px] leading-snug text-[#0E1713] group-hover:text-[#14533C] transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#394841]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#D6E1DB] space-y-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#394841]">
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums font-semibold text-[#0E1713]">
                      <Clock className="w-3.5 h-3.5 text-[#14533C] shrink-0" />
                      <span>{item.duration}</span>
                    </span>
                    <span aria-hidden="true" className="text-[#C6D4CC]">·</span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                      <span>{item.comfortProtocol}</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onBookTreatment(item)}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#0F291E] hover:bg-[#14533C] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <CalendarPlus className="w-3.5 h-3.5 text-[#6EE0A8] shrink-0" />
                      <span>Book visit</span>
                      <ArrowUpRight className="card-cta-arrow w-3.5 h-3.5 shrink-0" />
                    </button>

                    <a
                      href={buildWhatsAppUrl(item.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
