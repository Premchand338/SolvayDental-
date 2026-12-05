import { useEffect, useRef } from 'react';
import { CalendarCheck, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/dentalData';
import { buildWhatsAppUrl } from '../utils/bookingUtils';
import { gsap, prefersReducedMotion, smoothScrollTo } from '../utils/gsapConfig';
import BrandLogo from './BrandLogo';
import WhatsAppIcon from './WhatsAppIcon';

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !footerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.footer-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    smoothScrollTo(href, 72);
  };

  return (
    <footer
      ref={footerRef}
      className="border-t border-[#1D3E30] bg-[#0E221A] text-white pb-24 md:pb-12 pt-10 sm:pt-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#274F3E]">
          <div className="footer-reveal md:col-span-5 space-y-3.5">
            <BrandLogo variant="dark" size="md" />
            <p className="text-sm font-semibold text-[#D2E4DB] max-w-sm">
              Painless Root Canals · Implants · Aligners · Kids Care
            </p>
            <div className="pt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6EE0A8]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>100% Sterilised Tools · Upfront ₹ Pricing</span>
            </div>
          </div>

          <div className="footer-reveal md:col-span-3 space-y-2.5 text-sm">
            <div className="font-bold text-white mb-3">Quick Links</div>
            <div className="flex flex-col space-y-2 text-[#B8D1C4]">
              <a
                href="#treatments"
                onClick={(e) => handleLink(e, '#treatments')}
                className="hover:text-[#6EE0A8] transition-colors w-fit"
              >
                Treatments &amp; Prices
              </a>
              <a
                href="#smile-studio"
                onClick={(e) => handleLink(e, '#smile-studio')}
                className="hover:text-[#6EE0A8] transition-colors w-fit"
              >
                Before &amp; After
              </a>
              <a
                href="#journey"
                onClick={(e) => handleLink(e, '#journey')}
                className="hover:text-[#6EE0A8] transition-colors w-fit"
              >
                How It Works
              </a>
              <a
                href="#doctors"
                onClick={(e) => handleLink(e, '#doctors')}
                className="hover:text-[#6EE0A8] transition-colors w-fit"
              >
                Our Doctors
              </a>
              <a
                href="#contact"
                onClick={(e) => handleLink(e, '#contact')}
                className="hover:text-[#6EE0A8] transition-colors w-fit"
              >
                Contact &amp; FAQ
              </a>
            </div>
          </div>

          <div className="footer-reveal md:col-span-4 space-y-3 text-sm">
            <div className="font-bold text-white">Clinic Contact</div>
            <div className="text-[#B8D1C4] space-y-2">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#6EE0A8] shrink-0 mt-0.5" />
                <span>
                  {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
                </span>
              </p>
              <p className="flex items-center gap-2 font-mono tabular-nums text-white">
                <Phone className="w-4 h-4 text-[#6EE0A8] shrink-0" />
                <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="hover:text-[#6EE0A8]">
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#6EE0A8] shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-[#6EE0A8]">
                  {CLINIC_INFO.email}
                </a>
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#0B1D16] bg-[#6EE0A8] hover:bg-[#8BE8BA] rounded-lg transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Book Online</span>
              </button>
              <a
                href={buildWhatsAppUrl('Hi Solvay Dental, I have a quick question.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9BB7A9]">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.name} Bengaluru. All rights reserved.</p>
          <p>Indian Dental Association (IDA) Registered · Clear ₹ Pricing</p>
        </div>
      </div>
    </footer>
  );
}
