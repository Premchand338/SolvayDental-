import { useEffect, useRef, useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  HeartHandshake,
  MessageCircleHeart,
  ScanLine,
} from 'lucide-react';
import { JOURNEY_STAGES } from '../data/dentalData';
import { gsap, ScrollTrigger, prefersReducedMotion, smoothScrollTo } from '../utils/gsapConfig';
import { SectionEquipmentArt } from './ClinicalEquipmentArt';

interface CareJourneySectionProps {
  onOpenBooking: () => void;
}

const STAGE_ICONS = [ScanLine, FileCheck2, HeartHandshake, MessageCircleHeart];

export default function CareJourneySection({ onOpenBooking }: CareJourneySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineSpineRef = useRef<HTMLDivElement>(null);
  const scanBeamRef = useRef<SVGLineElement>(null);
  const blueprintPathRef = useRef<SVGPathElement>(null);
  const ceramicLayerRef = useRef<SVGGElement>(null);
  const shieldArcRef = useRef<SVGPathElement>(null);
  const pulpGroupRef = useRef<SVGGElement>(null);

  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (timelineSpineRef.current) {
        gsap.fromTo(
          timelineSpineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.journey-steps-column',
              start: 'top 65%',
              end: 'bottom 60%',
              scrub: 0.6,
            },
          }
        );
      }

      JOURNEY_STAGES.forEach((stage, idx) => {
        ScrollTrigger.create({
          trigger: `#journey-step-${stage.id}`,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveStage(idx),
          onEnterBack: () => setActiveStage(idx),
        });
      });

      gsap.from('.journey-head-reveal', {
        y: 24,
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

      gsap.from('.journey-diagram-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.82,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.journey-diagram-reveal',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.journey-card-reveal').forEach((card) => {
        gsap.from(card, {
          y: 24,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });

      if (scanBeamRef.current) {
        gsap.to(scanBeamRef.current, {
          y: 195,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const blueprintEl = blueprintPathRef.current;
    const ceramicEl = ceramicLayerRef.current;
    const shieldEl = shieldArcRef.current;
    const pulpEl = pulpGroupRef.current;

    if (blueprintEl) {
      const len = blueprintEl.getTotalLength();
      gsap.set(blueprintEl, { strokeDasharray: len });
      gsap.to(blueprintEl, {
        strokeDashoffset: activeStage >= 1 ? 0 : len,
        opacity: activeStage >= 1 ? 1 : 0.12,
        duration: 0.75,
        ease: 'power3.out',
      });
    }

    if (ceramicEl) {
      gsap.to(ceramicEl, {
        y: activeStage >= 2 ? 0 : -24,
        opacity: activeStage >= 2 ? 1 : 0,
        duration: 0.7,
        ease: 'power3.out',
      });
    }

    if (pulpEl) {
      gsap.to(pulpEl, {
        opacity: activeStage >= 2 ? 0.95 : 0.45,
        scale: activeStage === 2 ? 1.03 : 1,
        transformOrigin: '50% 60%',
        duration: 0.5,
        ease: 'power2.out',
      });
    }

    if (shieldEl) {
      const shieldLen = shieldEl.getTotalLength();
      gsap.set(shieldEl, { strokeDasharray: shieldLen });
      gsap.to(shieldEl, {
        strokeDashoffset: activeStage >= 3 ? 0 : shieldLen,
        opacity: activeStage >= 3 ? 1 : 0,
        duration: 0.85,
        ease: 'power3.out',
      });
    }
  }, [activeStage]);

  const currentStage = JOURNEY_STAGES[activeStage];
  const ActiveIcon = STAGE_ICONS[activeStage] || ScanLine;

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="py-10 sm:py-16 lg:py-24 border-t border-[#C6D4CC] bg-white"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6 mb-7 sm:mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="journey-head-reveal text-xs sm:text-sm text-[#14533C] font-semibold mb-1.5 sm:mb-2.5 inline-flex items-center gap-1.5">
              <ScanLine className="w-4 h-4 shrink-0" />
              <span>How Your Visit Works</span>
            </p>
            <h2 className="journey-head-reveal font-editorial font-bold text-[clamp(1.7rem,3.2vw,2.7rem)] leading-[1.12] tracking-[-0.025em] text-[#0E1713]">
              4 Simple Steps. Zero Confusion.
            </h2>
          </div>
          <div className="journey-head-reveal hidden sm:block">
            <SectionEquipmentArt variant="loupes-light" />
          </div>
        </div>

        {/* Sticky Diagram + Scroll-Driven Stages Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Sticky Animated Tooth Cross-Section Diagram */}
          <div className="journey-diagram-reveal lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#C6D4CC] bg-[#F1F5F3] p-5 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#394841] mb-4">
                <span className="font-mono tabular-nums font-semibold text-[#0F291E] inline-flex items-center gap-1.5">
                  <ActiveIcon className="w-3.5 h-3.5 text-[#14533C]" />
                  <span>Step {currentStage.index} / 04</span>
                </span>
                <span className="truncate max-w-[210px] text-right font-semibold text-[#0E1713]">
                  {currentStage.title}
                </span>
              </div>

              <div className="relative rounded-xl bg-white border border-[#C6D4CC] p-3 sm:p-4 flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 360 320"
                  role="img"
                  aria-label={`Animated clinical tooth diagram for ${currentStage.title}`}
                  className="w-full max-w-[215px] sm:max-w-[270px] lg:max-w-[330px] h-auto"
                >
                  <g stroke="#E3EBE6" strokeWidth="1">
                    <line x1="40" y1="60" x2="320" y2="60" />
                    <line x1="40" y1="120" x2="320" y2="120" />
                    <line x1="40" y1="180" x2="320" y2="180" />
                    <line x1="40" y1="240" x2="320" y2="240" />
                    <line x1="100" y1="30" x2="100" y2="290" />
                    <line x1="180" y1="30" x2="180" y2="290" />
                    <line x1="260" y1="30" x2="260" y2="290" />
                  </g>

                  <path
                    d="M 48 168 C 92 152, 128 176, 180 176 C 232 176, 268 152, 312 168 L 312 296 L 48 296 Z"
                    fill="#E9F2EC"
                  />
                  <path
                    d="M 48 168 C 92 152, 128 176, 180 176 C 232 176, 268 152, 312 168"
                    fill="none"
                    stroke="#8BA899"
                    strokeWidth="1.75"
                  />

                  <path
                    d="M 116 74 C 138 56, 162 72, 180 72 C 198 72, 222 56, 244 74 C 266 94, 264 134, 249 164 C 242 184, 236 226, 226 268 C 222 282, 206 282, 202 264 C 197 240, 191 214, 180 214 C 169 214, 163 240, 158 264 C 154 282, 138 282, 134 268 C 124 226, 118 184, 111 164 C 96 134, 94 94, 116 74 Z"
                    fill="#FFFFFF"
                    stroke="#0E1713"
                    strokeWidth="2"
                  />

                  <path
                    d="M 129 88 C 145 76, 164 88, 180 88 C 196 88, 215 76, 231 88 C 246 102, 245 132, 234 156 C 228 172, 224 212, 215 248 C 209 224, 199 196, 180 196 C 161 196, 151 224, 145 248 C 136 212, 132 172, 126 156 C 115 132, 114 102, 129 88 Z"
                    fill="#F3F7F4"
                    stroke="#B6C6BC"
                    strokeWidth="1.2"
                  />

                  <g ref={pulpGroupRef} opacity={0.45}>
                    <path
                      d="M 155 124 C 165 112, 195 112, 205 124 C 212 138, 208 164, 202 186 C 196 174, 188 168, 180 168 C 172 168, 164 174, 158 186 C 152 164, 148 138, 155 124 Z"
                      fill="#14533C"
                      fillOpacity="0.22"
                      stroke="#14533C"
                      strokeWidth="1.4"
                    />
                  </g>

                  <g opacity={activeStage === 0 ? 1 : 0.12} className="transition-opacity duration-300">
                    <line
                      ref={scanBeamRef}
                      x1="78"
                      y1="55"
                      x2="282"
                      y2="55"
                      stroke="#15803D"
                      strokeWidth="2.2"
                      strokeDasharray="6 4"
                    />
                    <circle cx="116" cy="74" r="4" fill="#15803D" />
                    <circle cx="244" cy="74" r="4" fill="#15803D" />
                    <circle cx="180" cy="72" r="4" fill="#15803D" />
                  </g>

                  <path
                    ref={blueprintPathRef}
                    d="M 110 68 C 135 46, 162 63, 180 63 C 198 63, 225 46, 250 68 C 274 90, 272 134, 257 166"
                    fill="none"
                    stroke="#14533C"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    opacity={0.15}
                  />

                  <g ref={ceramicLayerRef} opacity={0}>
                    <path
                      d="M 114 70 C 137 50, 162 66, 180 66 C 198 66, 223 50, 246 70 C 261 85, 263 108, 257 128 C 248 110, 232 95, 180 95 C 128 95, 112 110, 103 128 C 97 108, 99 85, 114 70 Z"
                      fill="#15803D"
                      fillOpacity="0.24"
                      stroke="#0F291E"
                      strokeWidth="2"
                    />
                    <text
                      x="180"
                      y="46"
                      textAnchor="middle"
                      fill="#0F291E"
                      fontSize="10"
                      fontFamily="Poppins, sans-serif"
                      fontWeight="700"
                    >
                      SMOOTH PROTECTIVE CAP
                    </text>
                  </g>

                  <path
                    ref={shieldArcRef}
                    d="M 86 154 C 78 82, 122 36, 180 36 C 238 36, 282 82, 274 154"
                    fill="none"
                    stroke="#15803D"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    opacity={0}
                  />
                </svg>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-[#394841] leading-relaxed">
                  {currentStage.svgCaption}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-[#C6D4CC] grid grid-cols-4 gap-2">
                {JOURNEY_STAGES.map((stage, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setActiveStage(idx);
                      if (window.innerWidth >= 1024) {
                        smoothScrollTo(`#journey-step-${stage.id}`, 120);
                      }
                    }}
                    className={`py-2 px-2 rounded-lg text-xs font-mono tabular-nums font-semibold transition-colors cursor-pointer ${
                      activeStage === idx
                        ? 'bg-[#0F291E] text-[#6EE0A8]'
                        : 'bg-white text-[#394841] border border-[#C6D4CC] hover:text-[#0E1713]'
                    }`}
                  >
                    {stage.index}
                  </button>
                ))}
              </div>

              {/* Mobile Compact Active-Step Details (Replaces tall 4-card vertical stack on < lg) */}
              <div className="lg:hidden mt-4 pt-4 border-t border-[#C6D4CC] space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#14533C]">{currentStage.title}</span>
                  <span className="font-mono tabular-nums font-semibold text-[#394841]">
                    {currentStage.duration}
                  </span>
                </div>
                <h3 className="font-editorial font-bold text-lg text-[#0E1713] leading-snug">
                  {currentStage.headline}
                </h3>
                <p className="text-xs sm:text-sm text-[#394841] leading-relaxed">
                  {currentStage.description}
                </p>
                <div className="text-xs font-semibold text-[#14533C] inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                  <span>{currentStage.clinicalDetail}</span>
                </div>
                <div className="pt-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={activeStage === 0}
                      onClick={() => setActiveStage((s) => Math.max(0, s - 1))}
                      aria-label="Previous step"
                      className="w-9 h-9 rounded-lg bg-white border border-[#C6D4CC] text-[#0E1713] disabled:opacity-40 inline-flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={activeStage === JOURNEY_STAGES.length - 1}
                      onClick={() =>
                        setActiveStage((s) => Math.min(JOURNEY_STAGES.length - 1, s + 1))
                      }
                      aria-label="Next step"
                      className="w-9 h-9 rounded-lg bg-[#0F291E] text-[#6EE0A8] disabled:opacity-40 inline-flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#0B1D16] bg-[#6EE0A8] hover:bg-[#8BE8BA] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Book Step 01</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scroll-Driven Narrative Milestones (Desktop lg+) */}
          <div className="journey-steps-column hidden lg:block lg:col-span-7 relative pl-6 sm:pl-10">
            <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-[#D6E1DB]" aria-hidden="true">
              <div
                ref={timelineSpineRef}
                className="w-full h-full bg-[#0F291E] origin-top"
                style={{ transform: 'scaleY(0.25)' }}
              />
            </div>

            <div className="space-y-8 sm:space-y-10">
              {JOURNEY_STAGES.map((stage, idx) => {
                const isActive = activeStage === idx;
                const StepIcon = STAGE_ICONS[idx] || ScanLine;
                return (
                  <article
                    key={stage.id}
                    id={`journey-step-${stage.id}`}
                    onClick={() => setActiveStage(idx)}
                    className={`journey-card-reveal rounded-2xl border p-6 sm:p-8 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'border-[#0F291E] bg-[#F1F5F3] shadow-sm'
                        : 'border-[#C6D4CC] bg-white hover:border-[#14533C]/50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#394841] mb-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-8 h-8 rounded-lg inline-flex items-center justify-center shrink-0 ${
                            isActive
                              ? 'bg-[#0F291E] text-[#6EE0A8]'
                              : 'bg-[#E2F2E9] text-[#14533C]'
                          }`}
                        >
                          <StepIcon className="w-4 h-4" />
                        </span>
                        <span className="font-mono tabular-nums font-bold text-[#14533C]">
                          {stage.index}.
                        </span>
                        <span className="font-semibold text-[#0E1713]">{stage.title}</span>
                      </div>
                      <span className="font-mono tabular-nums font-medium">{stage.duration}</span>
                    </div>

                    <h3 className="font-editorial font-bold text-2xl sm:text-[26px] leading-snug text-[#0E1713]">
                      {stage.headline}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#394841]">
                      {stage.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#C6D4CC]/80 text-xs font-semibold text-[#14533C] inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                      <span>{stage.clinicalDetail}</span>
                    </div>
                  </article>
                );
              })}

              {/* High-Contrast Conversion Strip */}
              <div className="journey-card-reveal pt-2 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0F291E] text-white p-6 sm:p-7 shadow-md">
                <div>
                  <p className="font-editorial font-bold text-lg text-white">
                    Start With Step 01.
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#B8D1C4] mt-1">
                    30-min digital checkup · Written ₹ cost plan.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#0B1D16] bg-[#6EE0A8] hover:bg-[#8BE8BA] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span>Book First Checkup</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

