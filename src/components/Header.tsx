import { useEffect, useRef, useState } from 'react';
import { CalendarCheck, Menu, Phone, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/dentalData';
import { buildWhatsAppUrl } from '../utils/bookingUtils';
import { smoothScrollTo, useMagneticHover } from '../utils/gsapConfig';
import BrandLogo from './BrandLogo';
import WhatsAppIcon from './WhatsAppIcon';

interface HeaderProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Treatments', shortLabel: 'Treatments', href: '#treatments', id: 'treatments' },
  { label: 'Before & After', shortLabel: 'Results', href: '#smile-studio', id: 'smile-studio' },
  { label: 'How It Works', shortLabel: '4 Steps', href: '#journey', id: 'journey' },
  { label: 'Doctors', shortLabel: 'Doctors', href: '#doctors', id: 'doctors' },
  { label: 'Contact', shortLabel: 'Book & FAQ', href: '#contact', id: 'contact' },
];

export default function Header({ onOpenBooking }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('treatments');
  const ctaRef = useRef<HTMLButtonElement>(null);

  useMagneticHover(ctaRef, 0.18);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track currently visible section for mobile 1-tap jump bar highlight
  useEffect(() => {
    const elements = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -58% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string,
    id?: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (id) setActiveSection(id);
    const offset = window.innerWidth < 768 ? 100 : 72;
    smoothScrollTo(href, offset);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-[#C6D4CC] shadow-xs'
          : 'bg-white border-[#D6E1DB]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-3 md:gap-4 lg:gap-8">
        {/* Zone 1: Creative Brand Logo + Wordmark */}
        <a
          href="#top"
          aria-label={CLINIC_INFO.name}
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            smoothScrollTo(0, 0);
          }}
          className="whitespace-nowrap shrink-0"
        >
          <BrandLogo variant="light" size="sm" />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center md:gap-4 lg:gap-7 text-xs lg:text-sm font-semibold text-[#394841]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href, link.id)}
              className="nav-underline py-1 hover:text-[#0F291E] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            ref={ctaRef}
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 lg:gap-2 px-3.5 lg:px-5 py-2 lg:py-2.5 text-xs lg:text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#14533C] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
          >
            <CalendarCheck className="w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0 text-[#6EE0A8]" />
            <span>Book Visit</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#C6D4CC] text-[#0E1713] hover:bg-[#EAF0EC] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile 1-Tap Quick Section Jump Strip (zero endless scrolling) */}
      <nav
        aria-label="Quick section explorer"
        className="md:hidden border-t border-[#E2EAE5] bg-[#F5F8F6]/95 px-3 py-1.5 flex items-center sm:justify-center gap-1.5 overflow-x-auto"
      >
        {NAV_LINKS.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={(e) => handleNavClick(e, link.href, link.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#0F291E] text-[#6EE0A8]'
                  : 'text-[#394841] bg-white border border-[#D4DFD9] hover:text-[#0E1713]'
              }`}
            >
              {link.shortLabel}
            </button>
          );
        })}
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAFBF9] border-t border-[#DAE2DC] px-5 py-5 space-y-5">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="py-3 text-base font-medium text-[#171D1A] border-b border-[#DAE2DC]/60 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="grid grid-cols-1 gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#2D5A47] hover:bg-[#234738] rounded-lg transition-colors cursor-pointer"
            >
              Book Online Appointment
            </button>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hello Solvay Dental, I would like to ask a question and check available appointment times.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium text-white bg-[#1D6F42] hover:bg-[#165934] rounded-lg transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium text-[#171D1A] bg-[#F2F5F2] border border-[#DAE2DC] rounded-lg hover:bg-[#E7EDE8] transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call Clinic</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
