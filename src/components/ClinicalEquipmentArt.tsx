import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/gsapConfig';

/**
 * Big Ceiling-Mounted Articulated Dental Operating Lamp ("Hanging Dentist Torch")
 * Casts a soft volumetric beam, floats gently with organic suspension sway,
 * and pivots smoothly on scroll via GSAP ScrollTrigger.
 */
export function HangingDentalTorch() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Smooth ceiling drop-in entrance
      gsap.from('.torch-assembly', {
        y: -36,
        rotation: -4,
        opacity: 0,
        duration: 1.05,
        ease: 'power3.out',
        transformOrigin: '62% 0%',
        clearProps: 'transform,opacity',
      });

      // Soft surgical beam fade-in
      gsap.from('.torch-beam', {
        opacity: 0,
        scaleY: 0.82,
        duration: 1.15,
        delay: 0.25,
        ease: 'power2.out',
        transformOrigin: '58% 18%',
      });

      // Continuous organic ceiling-suspension float on the lamp head & yoke
      gsap.to('.torch-float-sway', {
        y: 6,
        rotation: 1.8,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: '62% 8%',
      });

      // Counter-phase micro-float on the surgical lamp head itself
      gsap.to('.torch-head-float', {
        y: -4.5,
        rotation: -2.2,
        duration: 2.9,
        delay: 0.35,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: '54% 28%',
      });

      // Subtle living illumination breath on the volumetric beam & LEDs
      gsap.to('.torch-led-glow', {
        opacity: 0.96,
        scale: 1.05,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: 'center center',
      });

      gsap.to('.torch-beam-breath', {
        opacity: 0.82,
        scaleX: 1.03,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: '58% 18%',
      });

      // Scroll-linked gentle pendulum tilt & beam sweep
      gsap.to('.torch-arm-pivot', {
        rotation: 6.5,
        y: 14,
        ease: 'none',
        transformOrigin: '62% 0%',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.to('.torch-head-pivot', {
        rotation: -8,
        ease: 'none',
        transformOrigin: '50% 25%',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute top-0 right-[-26px] sm:right-[-10px] md:right-2 lg:right-[2%] xl:right-[4%] z-[5] lg:z-20 w-[135px] sm:w-[195px] md:w-[245px] lg:w-[330px] xl:w-[385px] opacity-80 sm:opacity-90 lg:opacity-100 overflow-visible"
    >
      <svg
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        <defs>
          {/* Soft Volumetric Surgical Light Cone */}
          <linearGradient id="torchBeamGrad" x1="215" y1="158" x2="65" y2="410" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6EE0A8" stopOpacity="0.34" />
            <stop offset="32%" stopColor="#A7F3D0" stopOpacity="0.16" />
            <stop offset="72%" stopColor="#ECFDF5" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="torchLensCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="55%" stopColor="#D1FAE5" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#6EE0A8" stopOpacity="0.25" />
          </radialGradient>

          <linearGradient id="armMetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B4332" />
            <stop offset="55%" stopColor="#0F291E" />
            <stop offset="100%" stopColor="#091912" />
          </linearGradient>

          <linearGradient id="headShell" x1="170" y1="108" x2="290" y2="178" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1C4735" />
            <stop offset="50%" stopColor="#0F291E" />
            <stop offset="100%" stopColor="#0A1D15" />
          </linearGradient>
        </defs>

        <g className="torch-assembly">
          <g className="torch-arm-pivot">
            {/* Ceiling Anchor Plate */}
            <rect x="234" y="0" width="54" height="10" rx="3" fill="#0F291E" />
            <rect x="248" y="10" width="26" height="8" rx="2" fill="#1E4A38" />

            {/* Ambient Floating Suspension Sub-Assembly */}
            <g className="torch-float-sway">
              {/* Vertical Suspension Column */}
              <rect x="256" y="16" width="10" height="40" fill="url(#armMetal)" />
              <circle cx="261" cy="56" r="10" fill="#0F291E" stroke="#6EE0A8" strokeWidth="2" />
              <circle cx="261" cy="56" r="3.5" fill="#6EE0A8" />

              {/* Upper Articulated Cantilever Arm */}
              <path
                d="M 261 56 L 312 88"
                stroke="url(#armMetal)"
                strokeWidth="11"
                strokeLinecap="round"
              />
              <path
                d="M 264 54 L 314 86"
                stroke="#356853"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Elbow Hinge Joint */}
              <circle cx="312" cy="88" r="11" fill="#0F291E" stroke="#C6D4CC" strokeWidth="2" />
              <circle cx="312" cy="88" r="4" fill="#6EE0A8" />

              {/* Lower Forearm to Torch Yoke */}
              <path
                d="M 312 88 L 244 122"
                stroke="url(#armMetal)"
                strokeWidth="9.5"
                strokeLinecap="round"
              />

              {/* Swiveling Big Dentist Torch Head + Volumetric Beam */}
              <g className="torch-head-pivot">
                <g className="torch-head-float">
                  {/* Volumetric Light Beam Cone */}
                  <g className="torch-beam-breath">
                    <path
                      className="torch-beam"
                      d="M 186 154 L 266 178 L 154 415 L 4 362 Z"
                      fill="url(#torchBeamGrad)"
                    />
                    {/* Subtle Optical Precision Rays inside Cone */}
                    <line
                      className="torch-beam"
                      x1="214"
                      y1="164"
                      x2="96"
                      y2="386"
                      stroke="#6EE0A8"
                      strokeOpacity="0.24"
                      strokeWidth="1.2"
                      strokeDasharray="4 6"
                    />
                    <line
                      className="torch-beam"
                      x1="234"
                      y1="170"
                      x2="132"
                      y2="398"
                      stroke="#FFFFFF"
                      strokeOpacity="0.28"
                      strokeWidth="1"
                      strokeDasharray="3 7"
                    />
                  </g>

                  {/* Torch Swivel Collar */}
                  <circle cx="244" cy="122" r="8" fill="#14533C" stroke="#6EE0A8" strokeWidth="1.6" />

                  {/* Classic Curved Dental Yoke Bracket */}
                  <path
                    d="M 244 122 C 266 124, 282 140, 276 164"
                    stroke="#0F291E"
                    strokeWidth="6"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Big Surgical Torch Head Dome */}
                  <path
                    d="M 186 138 C 198 110, 246 108, 274 134 C 282 142, 282 158, 272 172 L 184 148 C 181 144, 183 141, 186 138 Z"
                    fill="url(#headShell)"
                    stroke="#274F3E"
                    strokeWidth="2"
                  />
                  {/* Metallic Highlight Ridge on Dome */}
                  <path
                    d="M 200 130 C 216 116, 245 117, 264 133"
                    stroke="#6EE0A8"
                    strokeOpacity="0.55"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  {/* Left & Right Ergonomic Dental Positioning Handles */}
                  <path
                    d="M 186 146 C 170 148, 164 162, 174 174"
                    stroke="#0F291E"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 186 146 C 170 148, 164 162, 174 174"
                    stroke="#6EE0A8"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 271 170 C 284 176, 284 190, 272 197"
                    stroke="#0F291E"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 271 170 C 284 176, 284 190, 272 197"
                    stroke="#6EE0A8"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />

                  {/* Glowing Multi-LED Surgical Reflector Rim */}
                  <ellipse
                    cx="228"
                    cy="161"
                    rx="46"
                    ry="14"
                    transform="rotate(15 228 161)"
                    fill="#0A1D15"
                    stroke="#6EE0A8"
                    strokeWidth="2"
                  />
                  <ellipse
                    className="torch-led-glow"
                    cx="227"
                    cy="162"
                    rx="38"
                    ry="10"
                    transform="rotate(15 227 162)"
                    fill="url(#torchLensCore)"
                  />

                  {/* Precision LED Lens Nodes */}
                  <circle cx="206" cy="156" r="3" fill="#FFFFFF" />
                  <circle cx="220" cy="160" r="3.4" fill="#FFFFFF" />
                  <circle cx="235" cy="164" r="3.4" fill="#FFFFFF" />
                  <circle cx="249" cy="168" r="3" fill="#FFFFFF" />
                </g>
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

export type EquipmentVariant =
  | 'instruments-tray'
  | 'scanner-wand'
  | 'loupes-light'
  | 'sterile-caliper'
  | 'clinic-mirror';

interface SectionEquipmentArtProps {
  variant: EquipmentVariant;
  className?: string;
}

/**
 * Precision Dental Equipment Visual Metaphors for each section.
 * Reveals cleanly on scroll and drives layered, out-of-phase GSAP float loops
 * across instruments so the clinical hierarchy feels tactile and alive.
 */
export function SectionEquipmentArt({ variant, className = '' }: SectionEquipmentArtProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      // One-time scroll-triggered reveal on outer structural parts
      gsap.from('.equip-part', {
        y: 16,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      // Whole vignette gentle weightless hover drift
      gsap.to('.equip-stage-float', {
        y: -3.5,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Primary instrument organic float + delicate tilt
      gsap.to('.equip-float-primary', {
        y: -4.5,
        rotation: 2.2,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: 'center center',
      });

      // Secondary instrument counter-phase float for natural depth
      gsap.to('.equip-float-secondary', {
        y: 3.5,
        rotation: -1.8,
        duration: 3.1,
        delay: 0.45,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: 'center center',
      });

      // Optical / status accent pulse & micro-levitation
      gsap.to('.equip-float-accent', {
        y: -2.5,
        scale: 1.05,
        opacity: 0.78,
        duration: 2.2,
        delay: 0.25,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: 'center center',
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [variant]);

  if (variant === 'instruments-tray') {
    return (
      <div
        ref={wrapRef}
        aria-hidden="true"
        className={`pointer-events-none select-none inline-flex items-center ${className}`}
      >
        <svg viewBox="0 0 240 68" className="equip-stage-float w-[210px] sm:w-[240px] h-auto overflow-visible" fill="none">
          {/* Sterile Stainless Tray Outline */}
          <rect
            className="equip-part"
            x="4"
            y="8"
            width="232"
            height="52"
            rx="12"
            fill="#FFFFFF"
            stroke="#C6D4CC"
            strokeWidth="1.5"
          />
          <rect
            className="equip-part"
            x="10"
            y="14"
            width="220"
            height="40"
            rx="8"
            fill="#F1F5F3"
          />

          {/* Dental Inspection Mirror */}
          <g className="equip-part">
            <g className="equip-float-primary">
              <line x1="26" y1="36" x2="72" y2="36" stroke="#0F291E" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="34" y1="36" x2="54" y2="36" stroke="#6EE0A8" strokeWidth="1.5" strokeDasharray="2 3" />
              <path d="M 72 36 L 84 29" stroke="#14533C" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="92" cy="27" r="9.5" fill="#FFFFFF" stroke="#0F291E" strokeWidth="2" />
              <circle cx="92" cy="27" r="6" fill="#E2F2E9" />
              <path d="M 88 24 L 94 21" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          </g>

          {/* Ultrasonic Scaler Handpiece */}
          <g className="equip-part">
            <g className="equip-float-secondary">
              <rect x="114" y="29" width="54" height="10" rx="5" fill="#0F291E" />
              <rect x="122" y="32" width="22" height="4" rx="2" fill="#6EE0A8" />
              <path d="M 168 34 L 186 34 L 195 25" stroke="#14533C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <circle className="equip-float-accent" cx="198" cy="23" r="2.6" fill="#15803D" />
            </g>
          </g>

          {/* Precision Explorer Probe */}
          <g className="equip-part">
            <g className="equip-float-primary">
              <line x1="126" y1="47" x2="196" y2="47" stroke="#587066" strokeWidth="2" strokeLinecap="round" />
              <path d="M 196 47 C 204 47, 208 42, 212 37 C 214 35, 217 36, 216 40" stroke="#0F291E" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'scanner-wand') {
    return (
      <div
        ref={wrapRef}
        aria-hidden="true"
        className={`pointer-events-none select-none inline-flex items-center ${className}`}
      >
        <svg viewBox="0 0 220 64" className="equip-stage-float w-[190px] sm:w-[220px] h-auto overflow-visible" fill="none">
          <rect
            className="equip-part"
            x="2"
            y="6"
            width="216"
            height="52"
            rx="12"
            fill="#163528"
            stroke="#274F3E"
            strokeWidth="1.5"
          />
          {/* 3D Intraoral Optical Scanner Wand */}
          <g className="equip-part">
            <g className="equip-float-primary">
              <rect x="20" y="25" width="76" height="14" rx="7" fill="#0B1D16" stroke="#6EE0A8" strokeWidth="1.5" />
              <rect x="30" y="29" width="24" height="6" rx="3" fill="#274F3E" />
              <circle className="equip-float-accent" cx="66" cy="32" r="2.8" fill="#6EE0A8" />
              <path d="M 96 27 L 130 29 C 135 29, 138 31, 138 34 C 138 37, 134 38, 129 38 L 96 37 Z" fill="#E8F4EE" />
              {/* Optical Scan Beam */}
              <path className="equip-float-accent" d="M 134 38 L 154 50 L 122 50 Z" fill="#6EE0A8" fillOpacity="0.32" />
            </g>
          </g>
          {/* Shade Guide Fan */}
          <g className="equip-part">
            <g className="equip-float-secondary">
              <rect x="164" y="20" width="9" height="24" rx="3" fill="#FFFFFF" />
              <rect x="176" y="20" width="9" height="24" rx="3" fill="#EDF4F0" />
              <rect x="188" y="20" width="9" height="24" rx="3" fill="#D2E4DB" />
              <rect x="162" y="42" width="38" height="4" rx="2" fill="#6EE0A8" />
            </g>
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'loupes-light') {
    return (
      <div
        ref={wrapRef}
        aria-hidden="true"
        className={`pointer-events-none select-none inline-flex items-center ${className}`}
      >
        <svg viewBox="0 0 210 64" className="equip-stage-float w-[185px] sm:w-[210px] h-auto overflow-visible" fill="none">
          <rect
            className="equip-part"
            x="2"
            y="6"
            width="206"
            height="52"
            rx="12"
            fill="#F1F5F3"
            stroke="#C6D4CC"
            strokeWidth="1.5"
          />
          {/* Surgical Dental Loupes Frame + Coaxial Mini-Torch */}
          <g className="equip-part">
            <g className="equip-float-primary">
              <path d="M 28 24 Q 68 18 108 24" stroke="#0F291E" strokeWidth="2.5" strokeLinecap="round" />
              <rect x="34" y="24" width="28" height="19" rx="7" fill="#FFFFFF" stroke="#0F291E" strokeWidth="2" />
              <rect x="74" y="24" width="28" height="19" rx="7" fill="#FFFFFF" stroke="#0F291E" strokeWidth="2" />
              {/* Dual Magnification Barrels */}
              <circle cx="48" cy="35" r="6" fill="#0F291E" stroke="#6EE0A8" strokeWidth="1.6" />
              <circle cx="88" cy="35" r="6" fill="#0F291E" stroke="#6EE0A8" strokeWidth="1.6" />
              {/* Center Coaxial Mini-Torch */}
              <g className="equip-float-accent">
                <circle cx="68" cy="23" r="4.8" fill="#15803D" stroke="#0F291E" strokeWidth="1.5" />
                <circle cx="68" cy="23" r="2" fill="#FFFFFF" />
              </g>
            </g>
          </g>
          {/* Precision Calibration Scale */}
          <g className="equip-part">
            <g className="equip-float-secondary">
              <line x1="122" y1="32" x2="190" y2="32" stroke="#14533C" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="132" y1="26" x2="132" y2="38" stroke="#14533C" strokeWidth="1.5" />
              <line x1="150" y1="28" x2="150" y2="36" stroke="#14533C" strokeWidth="1.5" />
              <line x1="168" y1="26" x2="168" y2="38" stroke="#14533C" strokeWidth="1.5" />
              <line x1="186" y1="28" x2="186" y2="36" stroke="#15803D" strokeWidth="2" />
              <text x="122" y="49" fill="#14533C" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                4.5× PRECISION
              </text>
            </g>
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'sterile-caliper') {
    return (
      <div
        ref={wrapRef}
        aria-hidden="true"
        className={`pointer-events-none select-none inline-flex items-center ${className}`}
      >
        <svg viewBox="0 0 190 60" className="equip-stage-float w-[170px] sm:w-[190px] h-auto overflow-visible" fill="none">
          <rect
            className="equip-part"
            x="2"
            y="4"
            width="186"
            height="52"
            rx="12"
            fill="#FFFFFF"
            stroke="#C6D4CC"
            strokeWidth="1.5"
          />
          {/* Dental Measuring Caliper */}
          <g className="equip-part">
            <g className="equip-float-primary">
              <path d="M 24 38 L 62 18 L 72 30 L 34 46 Z" fill="#E2F2E9" stroke="#0F291E" strokeWidth="1.8" strokeLinejoin="round" />
              <circle cx="52" cy="30" r="3" fill="#0F291E" />
              <path d="M 62 18 L 84 14" stroke="#14533C" strokeWidth="2" strokeLinecap="round" />
              <path d="M 72 30 L 88 38" stroke="#14533C" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
          {/* Sterile Class B Seal */}
          <g className="equip-part">
            <g className="equip-float-secondary">
              <circle className="equip-float-accent" cx="122" cy="30" r="14" fill="#0F291E" />
              <path d="M 116 30 L 120 34 L 129 25" stroke="#6EE0A8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <text x="144" y="28" fill="#0E1713" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                CLASS B
              </text>
              <text x="144" y="40" fill="#14533C" fontSize="8" fontFamily="Poppins, sans-serif" fontWeight="600">
                STERILE
              </text>
            </g>
          </g>
        </svg>
      </div>
    );
  }

  // clinic-mirror
  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none select-none inline-flex items-center ${className}`}
    >
      <svg viewBox="0 0 184 56" className="equip-stage-float w-[164px] sm:w-[184px] h-auto overflow-visible" fill="none">
        <rect
          className="equip-part"
          x="2"
          y="4"
          width="180"
          height="48"
          rx="12"
          fill="#F1F5F3"
          stroke="#C6D4CC"
          strokeWidth="1.5"
        />
        <g className="equip-part">
          <g className="equip-float-primary">
            <line x1="20" y1="30" x2="62" y2="30" stroke="#0F291E" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 62 30 L 72 24" stroke="#14533C" strokeWidth="2" strokeLinecap="round" />
            <circle cx="80" cy="23" r="8.5" fill="#FFFFFF" stroke="#0F291E" strokeWidth="1.8" />
            <circle className="equip-float-accent" cx="80" cy="23" r="5" fill="#6EE0A8" fillOpacity="0.4" />
          </g>
        </g>
        <g className="equip-part">
          <g className="equip-float-secondary">
            <text x="100" y="26" fill="#0E1713" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              OPEN 7 DAYS
            </text>
            <text x="100" y="38" fill="#15803D" fontSize="8" fontFamily="Poppins, sans-serif" fontWeight="600">
              ZERO QUEUE
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}
