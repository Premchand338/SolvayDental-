import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/gsapConfig';

interface ServiceGraphicProps {
  serviceId: string;
  isHovered?: boolean;
}

export default function ServiceGraphic({
  serviceId,
  isHovered = false,
}: ServiceGraphicProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
      tlRef.current = tl;

      switch (serviceId) {
        case 'guided-biofilm-hygiene': {
          tl.fromTo(
            '.sg-spray-drop',
            { x: -14, y: -6, opacity: 0, scale: 0.5 },
            {
              x: 18,
              y: 4,
              opacity: 0.9,
              scale: 1,
              duration: 0.9,
              stagger: 0.14,
              ease: 'power2.out',
            },
            0
          )
            .to(
              '.sg-spray-drop',
              { opacity: 0, x: 30, duration: 0.45, stagger: 0.1 },
              0.7
            )
            .fromTo(
              '.sg-gleam',
              { x: -42, opacity: 0 },
              { x: 48, opacity: 0.75, duration: 1.1, ease: 'sine.inOut' },
              0.35
            )
            .to('.sg-gleam', { opacity: 0, duration: 0.35 }, 1.25);
          break;
        }

        case 'porcelain-veneers': {
          tl.fromTo(
            '.sg-veneer-shell',
            { y: -18, opacity: 0.25 },
            { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out' },
            0
          )
            .to(
              '.sg-gap-tooth-left',
              { x: 4, duration: 0.8, ease: 'power2.inOut' },
              0.35
            )
            .to(
              '.sg-gap-tooth-right',
              { x: -4, duration: 0.8, ease: 'power2.inOut' },
              0.35
            )
            .fromTo(
              '.sg-veneer-sheen',
              { x: -30, opacity: 0 },
              { x: 36, opacity: 0.85, duration: 0.8, ease: 'power1.inOut' },
              0.95
            )
            .to('.sg-veneer-sheen', { opacity: 0, duration: 0.3 }, 1.65)
            .to(
              ['.sg-veneer-shell', '.sg-gap-tooth-left', '.sg-gap-tooth-right'],
              { x: 0, y: 0, duration: 0.6, delay: 0.7 }
            );
          break;
        }

        case 'ceramic-implants': {
          tl.fromTo(
            '.sg-implant-root',
            { y: -14, opacity: 0.3 },
            { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
            0
          )
            .fromTo(
              '.sg-implant-crown',
              { y: -22, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.2)' },
              0.55
            )
            .fromTo(
              '.sg-implant-pulse',
              { scale: 0.85, opacity: 0.7 },
              { scale: 1.2, opacity: 0, duration: 0.9, ease: 'power2.out' },
              1.25
            )
            .to('.sg-implant-crown', { opacity: 1, duration: 0.9 });
          break;
        }

        case 'clear-aligners': {
          tl.fromTo(
            '.sg-align-tray',
            { y: -18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' },
            0
          )
            .to(
              '.sg-tooth-tilt-l',
              { rotation: 0, y: 0, transformOrigin: 'center center', duration: 0.9, ease: 'power2.inOut' },
              0.4
            )
            .to(
              '.sg-tooth-tilt-r',
              { rotation: 0, y: 0, transformOrigin: 'center center', duration: 0.9, ease: 'power2.inOut' },
              0.4
            )
            .to('.sg-align-tray', { opacity: 0.85, duration: 0.8 })
            .to(
              '.sg-tooth-tilt-l',
              { rotation: -10, y: 3, duration: 0.7, ease: 'power2.inOut' },
              2.2
            )
            .to(
              '.sg-tooth-tilt-r',
              { rotation: 9, y: -2, duration: 0.7, ease: 'power2.inOut' },
              2.2
            );
          break;
        }

        case 'microscope-endodontics': {
          const paths = wrapRef.current?.querySelectorAll<SVGPathElement>('.sg-canal-fill');
          paths?.forEach((p) => {
            const len = p.getTotalLength();
            gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          });

          tl.to('.sg-canal-fill', {
            strokeDashoffset: 0,
            duration: 1.1,
            stagger: 0.15,
            ease: 'power2.inOut',
          })
            .fromTo(
              '.sg-rc-cap',
              { y: -14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
              0.85
            )
            .to('.sg-rc-cap', { opacity: 1, duration: 0.9 });
          break;
        }

        case 'laser-periodontics': {
          tl.fromTo(
            '.sg-laser-head',
            { x: -46 },
            { x: 46, duration: 1.7, ease: 'sine.inOut' },
            0
          )
            .fromTo(
              '.sg-gum-wave',
              { opacity: 0.55 },
              { opacity: 1, duration: 0.9, ease: 'power2.out' },
              0.3
            )
            .to('.sg-laser-head', { x: -46, duration: 1.3, ease: 'sine.inOut' }, 1.75);
          break;
        }

        case 'gentle-pediatric': {
          const shield = wrapRef.current?.querySelector<SVGPathElement>('.sg-kids-shield');
          if (shield) {
            const len = shield.getTotalLength();
            gsap.set(shield, { strokeDasharray: len, strokeDashoffset: len });
          }

          tl.to('.sg-kids-shield', {
            strokeDashoffset: 0,
            duration: 1.2,
            ease: 'power2.out',
          })
            .fromTo(
              '.sg-kids-spark',
              { scale: 0.4, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.55,
                stagger: 0.15,
                transformOrigin: 'center center',
                ease: 'back.out(1.6)',
              },
              0.45
            )
            .to('.sg-kids-spark', { opacity: 0.25, duration: 0.7 }, 1.6);
          break;
        }

        case 'same-day-emergency': {
          tl.fromTo(
            '.sg-pain-ring',
            { scale: 0.65, opacity: 0.85 },
            {
              scale: 1.35,
              opacity: 0,
              duration: 1.0,
              stagger: 0.2,
              transformOrigin: 'center center',
              ease: 'power2.out',
            },
            0
          )
            .fromTo(
              '.sg-repair-chip',
              { x: 14, y: -12, opacity: 0 },
              { x: 0, y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
              0.55
            )
            .fromTo(
              '.sg-calm-check',
              { scale: 0.5, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.5, transformOrigin: 'center center', ease: 'back.out(1.7)' },
              1.15
            )
            .to('.sg-calm-check', { opacity: 1, duration: 0.8 });
          break;
        }

        case 'clinical-whitening': {
          tl.fromTo(
            '.sg-white-beam',
            { x: -58, opacity: 0 },
            { x: 58, opacity: 0.9, duration: 1.35, ease: 'sine.inOut' },
            0
          )
            .to('.sg-white-beam', { opacity: 0, duration: 0.35 }, 1.15)
            .fromTo(
              '.sg-shade-step',
              { opacity: 0.25, scaleY: 0.7 },
              {
                opacity: 1,
                scaleY: 1,
                duration: 0.35,
                stagger: 0.12,
                transformOrigin: 'bottom center',
                ease: 'power2.out',
              },
              0.25
            )
            .to('.sg-shade-step', { opacity: 1, duration: 0.9 });
          break;
        }

        default:
          break;
      }
    }, wrapRef);

    return () => {
      tlRef.current = null;
      ctx.revert();
    };
  }, [serviceId]);

  useEffect(() => {
    if (!tlRef.current) return;
    tlRef.current.timeScale(isHovered ? 1.55 : 1);
  }, [isHovered]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="service-graphic-shell relative w-full h-[124px] rounded-lg border border-[#DAE2DC]/90 bg-[#F2F5F2] overflow-hidden mb-5 flex items-center justify-center transition-colors duration-200 group-hover:bg-[#EBF2ED] group-hover:border-[#2D5A47]/35 will-change-transform"
    >
      {/* Subtle Architectural Micro-Grid Backdrop */}
      <svg
        viewBox="0 0 280 124"
        className="w-full h-full max-w-[320px]"
        fill="none"
      >
        <g stroke="#DCE4DE" strokeWidth="0.75">
          <line x1="0" y1="31" x2="280" y2="31" />
          <line x1="0" y1="62" x2="280" y2="62" />
          <line x1="0" y1="93" x2="280" y2="93" />
          <line x1="70" y1="0" x2="70" y2="124" />
          <line x1="140" y1="0" x2="140" y2="124" />
          <line x1="210" y1="0" x2="210" y2="124" />
        </g>

        {/* 01. Gentle Deep Cleaning & Full Checkup */}
        {serviceId === 'guided-biofilm-hygiene' && (
          <g>
            {/* Clean Tooth */}
            <path
              d="M 122 30 C 132 24, 140 30, 146 30 C 152 30, 160 24, 170 30 C 180 38, 179 58, 172 72 C 169 82, 166 96, 162 103 C 160 107, 154 106, 152 100 C 150 92, 148 84, 146 84 C 144 84, 142 92, 140 100 C 138 106, 132 107, 130 103 C 126 96, 123 82, 120 72 C 113 58, 112 38, 122 30 Z"
              fill="#FFFFFF"
              stroke="#171D1A"
              strokeWidth="1.6"
            />
            {/* Warm Water Spray Nozzle */}
            <path d="M 64 50 L 92 50 L 98 55 L 92 60 L 64 60 Z" fill="#2D5A47" />
            <circle className="sg-spray-drop" cx="106" cy="52" r="2.8" fill="#2D5A47" />
            <circle className="sg-spray-drop" cx="111" cy="58" r="2.2" fill="#1D6F42" />
            <circle className="sg-spray-drop" cx="103" cy="61" r="2.5" fill="#2D5A47" />
            <circle className="sg-spray-drop" cx="114" cy="49" r="1.8" fill="#63907B" />
            {/* Polishing Gleam Line */}
            <line
              className="sg-gleam"
              x1="146"
              y1="24"
              x2="132"
              y2="92"
              stroke="#2D5A47"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0"
            />
            <text x="194" y="54" fill="#2D5A47" fontSize="9" fontFamily="JetBrains Mono, monospace">
              WARM SPRAY
            </text>
            <text x="194" y="68" fill="#525E57" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Zero scraping
            </text>
          </g>
        )}

        {/* 02. Natural Smile Veneers & Gap Closure */}
        {serviceId === 'porcelain-veneers' && (
          <g>
            {/* Left & Right Front Teeth Closing Gap */}
            <g className="sg-gap-tooth-left">
              <rect
                x="102"
                y="34"
                width="31"
                height="56"
                rx="11"
                fill="#FFFFFF"
                stroke="#171D1A"
                strokeWidth="1.5"
              />
            </g>
            <g className="sg-gap-tooth-right">
              <rect
                x="147"
                y="34"
                width="31"
                height="56"
                rx="11"
                fill="#FFFFFF"
                stroke="#171D1A"
                strokeWidth="1.5"
              />
            </g>
            {/* Ultra-Thin Translucent Veneer Layer */}
            <g className="sg-veneer-shell">
              <rect
                x="106"
                y="34"
                width="31"
                height="56"
                rx="11"
                fill="#2D5A47"
                fillOpacity="0.14"
                stroke="#2D5A47"
                strokeWidth="1.6"
              />
              <rect
                x="143"
                y="34"
                width="31"
                height="56"
                rx="11"
                fill="#2D5A47"
                fillOpacity="0.14"
                stroke="#2D5A47"
                strokeWidth="1.6"
              />
            </g>
            <line
              className="sg-veneer-sheen"
              x1="140"
              y1="28"
              x2="128"
              y2="96"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0"
            />
            <text x="190" y="56" fill="#2D5A47" fontSize="9" fontFamily="JetBrains Mono, monospace">
              0.3mm THIN
            </text>
            <text x="190" y="70" fill="#525E57" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Natural finish
            </text>
          </g>
        )}

        {/* 03. Permanent Fixed Dental Implants */}
        {serviceId === 'ceramic-implants' && (
          <g>
            {/* Bone & Gum Foundation */}
            <path
              d="M 78 66 Q 140 58 202 66 L 202 114 L 78 114 Z"
              fill="#E5EFE9"
              stroke="#B8C8BE"
              strokeWidth="1.2"
            />
            {/* Implant Screw Post */}
            <g className="sg-implant-root">
              <path
                d="M 131 64 L 149 64 L 145 104 L 135 104 Z"
                fill="#2D5A47"
                fillOpacity="0.88"
              />
              <line x1="132" y1="73" x2="148" y2="73" stroke="#FAFBF9" strokeWidth="1.4" />
              <line x1="133" y1="81" x2="147" y2="81" stroke="#FAFBF9" strokeWidth="1.4" />
              <line x1="134" y1="89" x2="146" y2="89" stroke="#FAFBF9" strokeWidth="1.4" />
              <line x1="135" y1="97" x2="145" y2="97" stroke="#FAFBF9" strokeWidth="1.4" />
            </g>
            {/* Natural Crown Settling Onto Implant */}
            <g className="sg-implant-crown">
              <path
                d="M 122 24 C 131 19, 137 23, 140 23 C 143 23, 149 19, 158 24 C 164 30, 162 56, 154 63 L 126 63 C 118 56, 116 30, 122 24 Z"
                fill="#FFFFFF"
                stroke="#171D1A"
                strokeWidth="1.6"
              />
            </g>
            <circle
              className="sg-implant-pulse"
              cx="140"
              cy="63"
              r="14"
              stroke="#2D5A47"
              strokeWidth="1.4"
              opacity="0"
            />
            <text x="192" y="42" fill="#2D5A47" fontSize="9" fontFamily="JetBrains Mono, monospace">
              FIXED ROOT
            </text>
            <text x="192" y="55" fill="#525E57" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
              100% bite strength
            </text>
          </g>
        )}

        {/* 04. Invisible Clear Aligners & Braces */}
        {serviceId === 'clear-aligners' && (
          <g>
            {/* 4 Teeth Straightening */}
            <g className="sg-tooth-tilt-l" transform="rotate(-10 96 68) translate(0 3)">
              <rect x="84" y="44" width="24" height="44" rx="8" fill="#FFFFFF" stroke="#171D1A" strokeWidth="1.4" />
            </g>
            <g className="sg-tooth-tilt-r" transform="rotate(9 126 66) translate(0 -2)">
              <rect x="114" y="42" width="25" height="46" rx="8" fill="#FFFFFF" stroke="#171D1A" strokeWidth="1.4" />
            </g>
            <g className="sg-tooth-tilt-l" transform="rotate(-8 156 66) translate(0 2)">
              <rect x="144" y="42" width="25" height="46" rx="8" fill="#FFFFFF" stroke="#171D1A" strokeWidth="1.4" />
            </g>
            <g className="sg-tooth-tilt-r" transform="rotate(10 185 68) translate(0 -2)">
              <rect x="174" y="44" width="24" height="44" rx="8" fill="#FFFFFF" stroke="#171D1A" strokeWidth="1.4" />
            </g>
            {/* Translucent Clear Aligner Tray */}
            <path
              className="sg-align-tray"
              d="M 79 44 C 79 37, 86 35, 96 35 L 186 35 C 196 35, 203 37, 203 44 L 203 82 C 203 89, 195 93, 185 93 L 96 93 C 86 93, 79 89, 79 82 Z"
              fill="#2D5A47"
              fillOpacity="0.1"
              stroke="#2D5A47"
              strokeWidth="1.7"
              strokeDasharray="5 3"
            />
            <text x="140" y="23" textAnchor="middle" fill="#2D5A47" fontSize="9" fontFamily="JetBrains Mono, monospace">
              INVISIBLE TRAY ALIGNMENT
            </text>
          </g>
        )}

        {/* 05. Single-Sitting Painless Root Canal & Cap */}
        {serviceId === 'microscope-endodontics' && (
          <g>
            {/* Tooth Outline */}
            <path
              d="M 116 32 C 126 26, 134 32, 140 32 C 146 32, 154 26, 164 32 C 174 40, 173 60, 166 74 C 163 84, 160 98, 156 105 C 154 109, 148 108, 146 102 C 144 94, 142 86, 140 86 C 138 86, 136 94, 134 102 C 132 108, 126 109, 124 105 C 120 98, 117 84, 114 74 C 107 60, 106 40, 116 32 Z"
              fill="#FFFFFF"
              stroke="#171D1A"
              strokeWidth="1.6"
            />
            {/* Root Canals Filling Cleanly */}
            <path
              className="sg-canal-fill"
              d="M 140 50 C 134 62, 132 80, 129 99"
              stroke="#2D5A47"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              className="sg-canal-fill"
              d="M 140 50 C 146 62, 148 80, 151 99"
              stroke="#2D5A47"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Protective Top Cap */}
            <path
              className="sg-rc-cap"
              d="M 114 31 C 125 23, 134 30, 140 30 C 146 30, 155 23, 166 31 C 172 37, 173 48, 170 55 C 159 47, 121 47, 110 55 C 107 48, 108 37, 114 31 Z"
              fill="#2D5A47"
              fillOpacity="0.22"
              stroke="#2D5A47"
              strokeWidth="1.6"
            />
            <text x="188" y="54" fill="#2D5A47" fontSize="9" fontFamily="JetBrains Mono, monospace">
              1-SITTING CARE
            </text>
            <text x="188" y="68" fill="#525E57" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Tooth saved + cap
            </text>
          </g>
        )}

        {/* 06. Bleeding Gums & Laser Gum Care */}
        {serviceId === 'laser-periodontics' && (
          <g>
            {/* Three Teeth */}
            <rect x="92" y="24" width="28" height="46" rx="9" fill="#FFFFFF" stroke="#171D1A" strokeWidth="1.4" />
            <rect x="126" y="20" width="28" height="50" rx="9" fill="#FFFFFF" stroke="#171D1A" strokeWidth="1.4" />
            <rect x="160" y="24" width="28" height="46" rx="9" fill="#FFFFFF" stroke="#171D1A" strokeWidth="1.4" />
            {/* Healthy Gumline Wave */}
            <path
              className="sg-gum-wave"
              d="M 68 68 Q 106 54 123 68 Q 140 54 157 68 Q 174 54 212 68 L 212 108 L 68 108 Z"
              fill="#D9E8DF"
              stroke="#2D5A47"
              strokeWidth="1.6"
            />
            {/* Gentle Laser Gliding Along Gumline */}
            <g className="sg-laser-head">
              <line x1="140" y1="98" x2="140" y2="66" stroke="#1D6F42" strokeWidth="2" strokeDasharray="3 2" />
              <circle cx="140" cy="66" r="5" fill="#1D6F42" fillOpacity="0.28" stroke="#1D6F42" strokeWidth="1.5" />
              <rect x="134" y="96" width="12" height="16" rx="3" fill="#2D5A47" />
            </g>
            <text x="140" y="14" textAnchor="middle" fill="#2D5A47" fontSize="9" fontFamily="JetBrains Mono, monospace">
              STITCH-FREE LASER GUM HEALING
            </text>
          </g>
        )}

        {/* 07. Friendly Kids & Family Dental Care */}
        {serviceId === 'gentle-pediatric' && (
          <g>
            {/* Friendly Rounded Milk Tooth */}
            <path
              d="M 122 44 C 130 37, 136 42, 140 42 C 144 42, 150 37, 158 44 C 166 52, 165 72, 158 84 C 154 91, 146 92, 143 85 C 141 81, 139 81, 137 85 C 134 92, 126 91, 122 84 C 115 72, 114 52, 122 44 Z"
              fill="#FFFFFF"
              stroke="#171D1A"
              strokeWidth="1.6"
            />
            {/* Subtle Friendly Smile Curve Inside */}
            <path d="M 132 62 Q 140 69 148 62" stroke="#2D5A47" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="133" cy="54" r="1.6" fill="#171D1A" />
            <circle cx="147" cy="54" r="1.6" fill="#171D1A" />
            {/* Cavity Protection Dome Arc */}
            <path
              className="sg-kids-shield"
              d="M 96 86 C 92 40, 114 20, 140 20 C 166 20, 188 40, 184 86"
              stroke="#2D5A47"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Crisp Geometric Protection Plus Markers */}
            <g className="sg-kids-spark">
              <path d="M 86 38 L 94 38 M 90 34 L 90 42" stroke="#1D6F42" strokeWidth="1.8" strokeLinecap="round" />
            </g>
            <g className="sg-kids-spark">
              <path d="M 188 34 L 196 34 M 192 30 L 192 38" stroke="#1D6F42" strokeWidth="1.8" strokeLinecap="round" />
            </g>
            <g className="sg-kids-spark">
              <path d="M 196 64 L 202 64 M 199 61 L 199 67" stroke="#2D5A47" strokeWidth="1.6" strokeLinecap="round" />
            </g>
            <text x="140" y="109" textAnchor="middle" fill="#2D5A47" fontSize="9" fontFamily="JetBrains Mono, monospace">
              CAVITY SHIELD · FEAR-FREE
            </text>
          </g>
        )}

        {/* 08. Same-Day Toothache, Swelling & Broken Tooth */}
        {serviceId === 'same-day-emergency' && (
          <g>
            {/* Soothing Pulse Rings */}
            <circle
              className="sg-pain-ring"
              cx="140"
              cy="56"
              r="26"
              stroke="#2D5A47"
              strokeWidth="1.4"
              opacity="0"
            />
            <circle
              className="sg-pain-ring"
              cx="140"
              cy="56"
              r="36"
              stroke="#1D6F42"
              strokeWidth="1.1"
              opacity="0"
            />
            {/* Chipped Tooth Base */}
            <path
              d="M 118 32 C 127 26, 134 31, 140 31 L 148 31 L 146 44 L 160 46 C 166 56, 164 74, 158 86 C 154 96, 148 102, 145 96 C 142 90, 138 90, 135 96 C 132 102, 126 96, 122 86 C 114 70, 110 42, 118 32 Z"
              fill="#FFFFFF"
              stroke="#171D1A"
              strokeWidth="1.6"
            />
            {/* Repair Piece Bonding Smoothly */}
            <path
              className="sg-repair-chip"
              d="M 148 31 C 154 28, 161 31, 164 38 L 160 46 L 146 44 Z"
              fill="#2D5A47"
              fillOpacity="0.28"
              stroke="#2D5A47"
              strokeWidth="1.6"
            />
            {/* Calm Relief Check Badge */}
            <g className="sg-calm-check">
              <circle cx="192" cy="54" r="14" fill="#E5EFE9" stroke="#1D6F42" strokeWidth="1.6" />
              <path
                d="M 186 54 L 190 58 L 198 49"
                stroke="#1D6F42"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <text x="192" y="82" textAnchor="middle" fill="#2D5A47" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              SAME-DAY RELIEF
            </text>
          </g>
        )}

        {/* 09. Safe In-Clinic Teeth Whitening */}
        {serviceId === 'clinical-whitening' && (
          <g>
            {/* Three Front Teeth */}
            <rect x="86" y="34" width="26" height="48" rx="9" fill="#FFFFFF" stroke="#171D1A" strokeWidth="1.4" />
            <rect x="116" y="30" width="28" height="52" rx="9" fill="#FFFFFF" stroke="#171D1A" strokeWidth="1.5" />
            <rect x="148" y="34" width="26" height="48" rx="9" fill="#FFFFFF" stroke="#171D1A" strokeWidth="1.4" />
            {/* Optical Whitening Sweep */}
            <rect
              className="sg-white-beam"
              x="124"
              y="22"
              width="16"
              height="68"
              rx="8"
              fill="#2D5A47"
              fillOpacity="0.18"
              opacity="0"
            />
            {/* 5-Shade Brightness Meter Bars */}
            <g transform="translate(192, 42)">
              <rect className="sg-shade-step" x="0" y="24" width="8" height="16" rx="2" fill="#C9D6CE" />
              <rect className="sg-shade-step" x="12" y="18" width="8" height="22" rx="2" fill="#A5BCB0" />
              <rect className="sg-shade-step" x="24" y="12" width="8" height="28" rx="2" fill="#779B89" />
              <rect className="sg-shade-step" x="36" y="6" width="8" height="34" rx="2" fill="#4E7C66" />
              <rect className="sg-shade-step" x="48" y="0" width="8" height="40" rx="2" fill="#2D5A47" />
              <text x="28" y="54" textAnchor="middle" fill="#2D5A47" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                +5 SHADES
              </text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
