import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Crosshair,
  Eye,
  EyeOff,
  MoveHorizontal,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  ARCH_ZONES,
  SMILE_CASES,
  type ArchZone,
  type SpecialtyCategoryId,
} from '../data/dentalData';
import { buildWhatsAppUrl } from '../utils/bookingUtils';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../utils/gsapConfig';
import { SectionEquipmentArt } from './ClinicalEquipmentArt';
import ResilientImage from './ResilientImage';
import WhatsAppIcon from './WhatsAppIcon';

interface SmileStudioSectionProps {
  onOpenBooking: (preset?: {
    specialtyId?: Exclude<SpecialtyCategoryId, 'all'>;
    treatmentTitle?: string;
  }) => void;
}

interface ArchTooth {
  id: string;
  zoneId: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotate: number;
  code: string;
}

const UPPER_TEETH: ArchTooth[] = [
  { id: 'u-17', zoneId: 'upper-molars', x: 56, y: 124, w: 28, h: 24, rotate: -76, code: '17' },
  { id: 'u-16', zoneId: 'upper-molars', x: 64, y: 97, w: 28, h: 24, rotate: -65, code: '16' },
  { id: 'u-15', zoneId: 'upper-premolars', x: 78, y: 72, w: 22, h: 22, rotate: -50, code: '15' },
  { id: 'u-14', zoneId: 'upper-premolars', x: 97, y: 51, w: 22, h: 22, rotate: -36, code: '14' },
  { id: 'u-13', zoneId: 'upper-anterior', x: 120, y: 36, w: 21, h: 24, rotate: -22, code: '13' },
  { id: 'u-12', zoneId: 'upper-anterior', x: 145, y: 26, w: 20, h: 24, rotate: -10, code: '12' },
  { id: 'u-11', zoneId: 'upper-anterior', x: 172, y: 22, w: 24, h: 26, rotate: -3, code: '11' },
  { id: 'u-21', zoneId: 'upper-anterior', x: 204, y: 22, w: 24, h: 26, rotate: 3, code: '21' },
  { id: 'u-22', zoneId: 'upper-anterior', x: 235, y: 26, w: 20, h: 24, rotate: 10, code: '22' },
  { id: 'u-23', zoneId: 'upper-anterior', x: 259, y: 36, w: 21, h: 24, rotate: 22, code: '23' },
  { id: 'u-24', zoneId: 'upper-premolars', x: 281, y: 51, w: 22, h: 22, rotate: 36, code: '24' },
  { id: 'u-25', zoneId: 'upper-premolars', x: 300, y: 72, w: 22, h: 22, rotate: 50, code: '25' },
  { id: 'u-26', zoneId: 'upper-molars', x: 308, y: 97, w: 28, h: 24, rotate: 65, code: '26' },
  { id: 'u-27', zoneId: 'upper-molars', x: 316, y: 124, w: 28, h: 24, rotate: 76, code: '27' },
];

const LOWER_TEETH: ArchTooth[] = [
  { id: 'l-47', zoneId: 'lower-molars', x: 58, y: 174, w: 28, h: 24, rotate: 76, code: '47' },
  { id: 'l-46', zoneId: 'lower-molars', x: 67, y: 201, w: 28, h: 24, rotate: 64, code: '46' },
  { id: 'l-45', zoneId: 'lower-molars', x: 82, y: 226, w: 23, h: 21, rotate: 48, code: '45' },
  { id: 'l-44', zoneId: 'lower-anterior', x: 103, y: 246, w: 21, h: 21, rotate: 34, code: '44' },
  { id: 'l-43', zoneId: 'lower-anterior', x: 126, y: 260, w: 20, h: 22, rotate: 20, code: '43' },
  { id: 'l-42', zoneId: 'lower-anterior', x: 151, y: 269, w: 18, h: 22, rotate: 9, code: '42' },
  { id: 'l-41', zoneId: 'lower-anterior', x: 175, y: 272, w: 19, h: 23, rotate: 2, code: '41' },
  { id: 'l-31', zoneId: 'lower-anterior', x: 206, y: 272, w: 19, h: 23, rotate: -2, code: '31' },
  { id: 'l-32', zoneId: 'lower-anterior', x: 231, y: 269, w: 18, h: 22, rotate: -9, code: '32' },
  { id: 'l-33', zoneId: 'lower-anterior', x: 254, y: 260, w: 20, h: 22, rotate: -20, code: '33' },
  { id: 'l-34', zoneId: 'lower-anterior', x: 276, y: 246, w: 21, h: 21, rotate: -34, code: '34' },
  { id: 'l-35', zoneId: 'lower-molars', x: 295, y: 226, w: 23, h: 21, rotate: -48, code: '35' },
  { id: 'l-36', zoneId: 'lower-molars', x: 305, y: 201, w: 28, h: 24, rotate: -64, code: '36' },
  { id: 'l-37', zoneId: 'lower-molars', x: 314, y: 174, w: 28, h: 24, rotate: -76, code: '37' },
];

export default function SmileStudioSection({ onOpenBooking }: SmileStudioSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrubberRef = useRef<HTMLDivElement>(null);
  const detailPanelRef = useRef<HTMLDivElement>(null);
  const casePanelRef = useRef<HTMLDivElement>(null);

  const [mobileView, setMobileView] = useState<'results' | 'guide'>('results');
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const [dragging, setDragging] = useState(false);
  const [showProportionGrid, setShowProportionGrid] = useState(true);

  const [activeZoneId, setActiveZoneId] = useState<string>(ARCH_ZONES[0].id);
  const [hoveredZoneId, setHoveredZoneId] = useState<string | null>(null);

  const activeCase = SMILE_CASES[activeCaseIdx];
  const displayZoneId = hoveredZoneId || activeZoneId;
  const activeZone: ArchZone =
    ARCH_ZONES.find((z) => z.id === displayZoneId) || ARCH_ZONES[0];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.studio-reveal-a', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.studio-part-a',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.studio-reveal-b', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.studio-part-b',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion() || !detailPanelRef.current) return;
    gsap.fromTo(
      detailPanelRef.current,
      { y: 10, opacity: 0.45 },
      { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }, [activeZone.id]);

  useEffect(() => {
    if (prefersReducedMotion() || !casePanelRef.current) return;
    gsap.fromTo(
      casePanelRef.current,
      { y: 10, opacity: 0.45 },
      { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }, [activeCaseIdx]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const selector = mobileView === 'results' ? '.studio-reveal-a' : '.studio-reveal-b';
    const targets = sectionRef.current.querySelectorAll(selector);
    if (targets.length > 0) {
      if (prefersReducedMotion()) {
        gsap.set(targets, { opacity: 1, y: 0, clearProps: 'transform,opacity' });
      } else {
        gsap.fromTo(
          targets,
          { y: 12, opacity: 0.3 },
          {
            y: 0,
            opacity: 1,
            duration: 0.34,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }
    ScrollTrigger.refresh();
  }, [mobileView]);

  const updateSliderFromClientX = (clientX: number) => {
    const container = scrubberRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, rawPct));
    setSliderPos(clamped);
  };

  useEffect(() => {
    if (!dragging) return;
    const onPointerMove = (e: PointerEvent) => {
      updateSliderFromClientX(e.clientX);
    };
    const onPointerUp = () => setDragging(false);

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [dragging]);

  const beforeFilterClass =
    activeCase.visualPreset === 'veneers'
      ? 'sepia-[0.26] saturate-[0.82] brightness-[0.94] contrast-[0.96]'
      : activeCase.visualPreset === 'aligners'
        ? 'sepia-[0.18] saturate-[0.78] brightness-[0.93] contrast-[1.02]'
        : 'sepia-[0.22] saturate-[0.74] brightness-[0.92] contrast-[0.98]';

  const handleZoneKeyDown = (e: React.KeyboardEvent, zoneId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveZoneId(zoneId);
    }
  };

  return (
    <section
      id="smile-studio"
      ref={sectionRef}
      className="py-10 sm:py-16 lg:py-24 bg-[#0E221A] text-white border-t border-[#1D3E30]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-10 lg:space-y-24">
        {/* Mobile 1-Tap Switcher between Before/After & Tooth Guide */}
        <div
          role="tablist"
          aria-label="Switch smile studio view"
          className="lg:hidden grid grid-cols-2 gap-1.5 bg-[#163528] p-1.5 rounded-xl border border-[#274F3E]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === 'results'}
            onClick={() => setMobileView('results')}
            className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              mobileView === 'results'
                ? 'bg-[#6EE0A8] text-[#0B1D16]'
                : 'text-[#C2D8CD] hover:text-white'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
            <span>Before &amp; After</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === 'guide'}
            onClick={() => setMobileView('guide')}
            className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              mobileView === 'guide'
                ? 'bg-[#6EE0A8] text-[#0B1D16]'
                : 'text-[#C2D8CD] hover:text-white'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5 shrink-0" />
            <span>Tap Where It Hurts</span>
          </button>
        </div>

        {/* PART A: Interactive Smile Transformation Scrubber */}
        <div className={`studio-part-a ${mobileView === 'results' ? 'block' : 'hidden lg:block'}`}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 lg:mb-10">
            <div className="max-w-2xl">
              <p className="studio-reveal-a text-sm text-[#6EE0A8] font-semibold mb-2.5 inline-flex items-center gap-1.5 tracking-wide">
                <SlidersHorizontal className="w-4 h-4 shrink-0" />
                <span>Real Smile Results</span>
              </p>
              <h2 className="studio-reveal-a font-editorial font-bold text-[clamp(1.85rem,3.2vw,2.7rem)] leading-[1.12] tracking-[-0.025em] text-white">
                Before &amp; After. Real Results.
              </h2>
            </div>

            {/* High-Contrast Case Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Clinical smile transformation cases"
              className="studio-reveal-a flex items-center gap-1.5 overflow-x-auto max-w-full bg-[#163528] p-1.5 rounded-xl border border-[#274F3E]"
            >
              {SMILE_CASES.map((c, idx) => (
                <button
                  key={c.id}
                  role="tab"
                  type="button"
                  aria-selected={activeCaseIdx === idx}
                  onClick={() => {
                    setActiveCaseIdx(idx);
                    setSliderPos(52);
                  }}
                  className={`px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCaseIdx === idx
                      ? 'bg-[#6EE0A8] text-[#0B1D16]'
                      : 'text-[#C2D8CD] hover:text-white'
                  }`}
                >
                  {c.title}
                </button>
              ))}
            </div>
          </div>

          <div className="studio-reveal-a grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Draggable Before/After Viewport */}
            <div className="lg:col-span-7 flex flex-col">
              <div
                ref={scrubberRef}
                onPointerDown={(e) => {
                  setDragging(true);
                  updateSliderFromClientX(e.clientX);
                }}
                className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#274F3E] bg-[#091611] select-none touch-none cursor-ew-resize shadow-lg"
              >
                <ResilientImage
                  src={activeCase.image}
                  alt={`After clinical transformation — ${activeCase.title}`}
                  fallbackLabel={activeCase.title}
                  className="w-full h-full object-cover object-center pointer-events-none"
                />

                <div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <ResilientImage
                    src={activeCase.image}
                    alt={`Baseline consultation state — ${activeCase.title}`}
                    fallbackLabel={`${activeCase.title} Baseline`}
                    className={`w-full h-full object-cover object-center ${beforeFilterClass}`}
                  />
                  <div className="absolute inset-0 bg-[#6B5B45]/14 mix-blend-multiply" />
                </div>

                {showProportionGrid && (
                  <svg
                    viewBox="0 0 800 600"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
                  >
                    <line
                      x1="400"
                      y1="80"
                      x2="400"
                      y2="520"
                      stroke="#FAFBF9"
                      strokeWidth="1"
                      strokeDasharray="4 6"
                    />
                    <path
                      d="M 255 315 Q 400 355 545 315"
                      fill="none"
                      stroke="#6EE0A8"
                      strokeWidth="1.5"
                      strokeDasharray="5 5"
                    />
                    <circle cx="400" cy="335" r="4" fill="none" stroke="#6EE0A8" strokeWidth="1.5" />
                    <line
                      x1="280"
                      y1="265"
                      x2="520"
                      y2="265"
                      stroke="#FAFBF9"
                      strokeWidth="0.75"
                      strokeOpacity="0.55"
                    />
                  </svg>
                )}

                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#081510]/90 via-[#081510]/45 to-transparent pointer-events-none" />

                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 max-w-[44%] text-white pointer-events-none">
                  <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-white/75">
                    Before
                  </div>
                  <div className="text-[11px] sm:text-sm font-semibold leading-tight truncate">
                    {activeCase.beforeShade}
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 max-w-[44%] text-right text-white pointer-events-none">
                  <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#6EE0A8]">
                    After
                  </div>
                  <div className="text-[11px] sm:text-sm font-semibold leading-tight truncate">
                    {activeCase.afterShade}
                  </div>
                </div>

                <div
                  className="absolute inset-y-0 w-0.5 bg-[#6EE0A8] pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label="Drag to compare before and after smile results"
                    aria-valuemin={8}
                    aria-valuemax={92}
                    aria-valuenow={Math.round(sliderPos)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(8, p - 5));
                      if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(92, p + 5));
                    }}
                    className={`pointer-events-auto absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#6EE0A8] text-[#0B1D16] shadow-xl flex items-center justify-center transition-transform duration-150 ${
                      dragging ? 'scale-110' : 'hover:scale-105'
                    }`}
                  >
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#B8D1C4]">
                <span>Slide left or right to compare before and after</span>
                <button
                  type="button"
                  onClick={() => setShowProportionGrid((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#6EE0A8] transition-colors cursor-pointer"
                >
                  {showProportionGrid ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Hide smile lines</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Show smile lines</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right High-Contrast Breakdown Card */}
            <div
              ref={casePanelRef}
              className="lg:col-span-5 rounded-2xl border border-[#274F3E] bg-[#163528] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs text-[#B8D1C4] flex flex-wrap items-center gap-2 mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#6EE0A8] shrink-0" />
                  <span className="font-semibold text-[#6EE0A8]">{activeCase.procedure}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeCase.timeline}</span>
                </div>

                <h3 className="font-editorial font-bold text-2xl sm:text-[26px] text-white leading-snug">
                  {activeCase.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-[#D2E4DB] leading-relaxed">
                  {activeCase.patientNote}
                </p>

                <div className="mt-6 space-y-4 pt-5 border-t border-[#274F3E]">
                  <div>
                    <div className="text-xs font-semibold text-[#A9C4B7] mb-1 inline-flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Before Treatment</span>
                    </div>
                    <p className="text-sm text-[#D2E4DB] leading-relaxed">
                      {activeCase.beforeSummary}
                    </p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#6EE0A8] mb-1 inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>After Treatment</span>
                    </div>
                    <p className="text-sm text-white leading-relaxed">
                      {activeCase.afterSummary}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#274F3E] grid grid-cols-3 gap-2.5 sm:gap-4">
                  {activeCase.metrics.map((m) => (
                    <div key={m.label} className="min-w-0">
                      <div className="font-mono tabular-nums text-base sm:text-lg font-semibold text-[#6EE0A8] truncate">
                        {m.value}
                      </div>
                      <div className="text-[11px] sm:text-xs text-[#B8D1C4] mt-0.5 truncate">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#274F3E] flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      specialtyId:
                        activeCase.visualPreset === 'veneers'
                          ? 'cosmetic'
                          : activeCase.visualPreset === 'aligners'
                            ? 'orthodontics'
                            : 'implants',
                      treatmentTitle: activeCase.title,
                    })
                  }
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 text-xs sm:text-sm font-bold text-[#0B1D16] bg-[#6EE0A8] hover:bg-[#8BE8BA] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span>Book Checkup</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hi Solvay Dental, I saw the ${activeCase.title} result on your website and want to know the cost and appointment timings with ${activeCase.clinician}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Ask Cost</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* PART B: Interactive Tooth Guide (High Contrast Dark Canvas) */}
        <div
          className={`studio-part-b lg:pt-14 lg:border-t lg:border-[#274F3E] ${
            mobileView === 'guide' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 lg:mb-10">
            <div className="max-w-2xl">
              <p className="studio-reveal-b text-sm text-[#6EE0A8] font-semibold mb-2.5 inline-flex items-center gap-1.5">
                <Crosshair className="w-4 h-4 shrink-0" />
                <span>Interactive Tooth Guide</span>
              </p>
              <h2 className="studio-reveal-b font-editorial font-bold text-[clamp(1.75rem,2.9vw,2.5rem)] leading-[1.12] tracking-[-0.025em] text-white">
                Tap Where It Hurts.
              </h2>
            </div>
            <div className="studio-reveal-b flex flex-col lg:items-end gap-2">
              <SectionEquipmentArt variant="scanner-wand" />
              <p className="text-sm font-semibold text-[#C2D8CD] max-w-sm lg:text-right">
                Select any tooth or gum area for instant care guidance.
              </p>
            </div>
          </div>

          <div className="studio-reveal-b grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Interactive SVG Arch Canvas */}
            <div className="lg:col-span-6 rounded-2xl border border-[#274F3E] bg-[#163528] p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs text-[#B8D1C4]">
                <span>Tap any tooth or gum area</span>
                <span className="font-mono tabular-nums font-semibold text-[#6EE0A8]">
                  Selected: {activeZone.label}
                </span>
              </div>

              <div className="relative flex items-center justify-center py-2">
                <svg
                  viewBox="0 0 400 320"
                  role="img"
                  aria-label="Interactive anatomical dental arch diagram"
                  className="w-full max-w-[440px] h-auto select-none"
                >
                  <line
                    x1="200"
                    y1="10"
                    x2="200"
                    y2="310"
                    stroke="#2B5644"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                  <line
                    x1="28"
                    y1="160"
                    x2="372"
                    y2="160"
                    stroke="#2B5644"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />

                  <path
                    d="M 54 140 C 56 42, 128 10, 200 10 C 272 10, 344 42, 346 140"
                    fill="none"
                    stroke={
                      displayZoneId === 'periodontal-line' ? '#6EE0A8' : '#356853'
                    }
                    strokeWidth={displayZoneId === 'periodontal-line' ? 10 : 6}
                    strokeLinecap="round"
                    className="transition-all duration-200 cursor-pointer"
                    onMouseEnter={() => setHoveredZoneId('periodontal-line')}
                    onMouseLeave={() => setHoveredZoneId(null)}
                    onClick={() => setActiveZoneId('periodontal-line')}
                    tabIndex={0}
                    role="button"
                    aria-label="Inspect Upper Gumline and Gum Care"
                    onKeyDown={(e) => handleZoneKeyDown(e, 'periodontal-line')}
                  />

                  <path
                    d="M 58 180 C 60 278, 130 308, 200 308 C 270 308, 340 278, 342 180"
                    fill="none"
                    stroke={
                      displayZoneId === 'periodontal-line' ? '#6EE0A8' : '#356853'
                    }
                    strokeWidth={displayZoneId === 'periodontal-line' ? 10 : 6}
                    strokeLinecap="round"
                    className="transition-all duration-200 cursor-pointer"
                    onMouseEnter={() => setHoveredZoneId('periodontal-line')}
                    onMouseLeave={() => setHoveredZoneId(null)}
                    onClick={() => setActiveZoneId('periodontal-line')}
                  />

                  <text
                    x="200"
                    y="112"
                    textAnchor="middle"
                    fill="#B8D1C4"
                    fontSize="10"
                    fontFamily="Poppins, sans-serif"
                    fontWeight="600"
                    letterSpacing="0.06em"
                  >
                    UPPER TEETH
                  </text>
                  <text
                    x="200"
                    y="214"
                    textAnchor="middle"
                    fill="#B8D1C4"
                    fontSize="10"
                    fontFamily="Poppins, sans-serif"
                    fontWeight="600"
                    letterSpacing="0.06em"
                  >
                    LOWER TEETH
                  </text>

                  {[...UPPER_TEETH, ...LOWER_TEETH].map((tooth) => {
                    const isHighlighted = displayZoneId === tooth.zoneId;
                    const cx = tooth.x + tooth.w / 2;
                    const cy = tooth.y + tooth.h / 2;
                    return (
                      <g
                        key={tooth.id}
                        transform={`rotate(${tooth.rotate} ${cx} ${cy})`}
                        onMouseEnter={() => setHoveredZoneId(tooth.zoneId)}
                        onMouseLeave={() => setHoveredZoneId(null)}
                        onClick={() => setActiveZoneId(tooth.zoneId)}
                        onKeyDown={(e) => handleZoneKeyDown(e, tooth.zoneId)}
                        tabIndex={0}
                        role="button"
                        aria-label={`Tooth ${tooth.code} — inspect zone`}
                        className="cursor-pointer outline-none"
                      >
                        <rect
                          x={tooth.x}
                          y={tooth.y}
                          width={tooth.w}
                          height={tooth.h}
                          rx={Math.min(tooth.w, tooth.h) * 0.38}
                          fill={isHighlighted ? '#6EE0A8' : '#F4F8F6'}
                          stroke={isHighlighted ? '#FFFFFF' : '#588270'}
                          strokeWidth={isHighlighted ? 2 : 1.25}
                          className="transition-colors duration-200"
                        />
                        <text
                          x={cx}
                          y={cy + 3}
                          textAnchor="middle"
                          fontSize="7.5"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="600"
                          fill={isHighlighted ? '#0B1D16' : '#264236'}
                          className="pointer-events-none"
                        >
                          {tooth.code}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4 pt-4 border-t border-[#274F3E] flex flex-wrap gap-2">
                {ARCH_ZONES.map((zone) => {
                  const isActive = activeZone.id === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setActiveZoneId(zone.id)}
                      onMouseEnter={() => setHoveredZoneId(zone.id)}
                      onMouseLeave={() => setHoveredZoneId(null)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#6EE0A8] text-[#0B1D16]'
                          : 'bg-[#0E221A] text-[#C2D8CD] border border-[#274F3E] hover:text-white'
                      }`}
                    >
                      {zone.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Clinical Zone Prescription Card */}
            <div
              ref={detailPanelRef}
              className="lg:col-span-6 rounded-2xl border border-[#274F3E] bg-[#163528] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8D1C4] mb-3">
                  <span className="font-semibold text-[#6EE0A8]">{activeZone.regionName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeZone.toothRange}</span>
                </div>

                <h3 className="font-editorial font-bold text-2xl sm:text-[28px] text-white leading-snug">
                  {activeZone.label}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-[#D2E4DB] leading-relaxed">
                  {activeZone.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#274F3E]">
                  <div>
                    <h4 className="text-xs font-semibold text-[#A9C4B7] mb-2.5 inline-flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-[#6EE0A8]" />
                      <span>Common Problems Here</span>
                    </h4>
                    <ul className="space-y-2 text-sm text-[#D2E4DB]">
                      {activeZone.commonSymptoms.map((symptom) => (
                        <li key={symptom} className="flex items-start gap-2">
                          <span className="text-[#6EE0A8] font-mono text-xs mt-0.5">—</span>
                          <span>{symptom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-[#6EE0A8] mb-2.5 inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Best Treatments</span>
                    </h4>
                    <ul className="space-y-2 text-sm text-white font-semibold">
                      {activeZone.recommendedTreatments.map((tr) => (
                        <li key={tr} className="flex items-start gap-2">
                          <span className="text-[#6EE0A8] font-mono text-xs mt-0.5">→</span>
                          <span>{tr}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-[#0E221A] border border-[#274F3E] text-sm text-white flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#6EE0A8] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#6EE0A8]">Comfort promise: </span>
                    <span className="text-[#D2E4DB]">{activeZone.comfortNote}</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#274F3E] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      specialtyId: activeZone.primaryCategory,
                      treatmentTitle: activeZone.recommendedTreatments[0],
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#0B1D16] bg-[#6EE0A8] hover:bg-[#8BE8BA] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span>Book for {activeZone.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={buildWhatsAppUrl(activeZone.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
