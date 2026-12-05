import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock } from 'lucide-react';
import {
  CLINICIANS,
  TREATMENTS,
  type SpecialtyCategoryId,
} from '../data/dentalData';
import {
  buildAppointmentWhatsAppMessage,
  buildWhatsAppUrl,
  downloadCalendarIcs,
  generateBookingReference,
  generateUpcomingDates,
  getAvailableTimeSlots,
  type ConfirmedBooking,
} from '../utils/bookingUtils';
import { gsap, prefersReducedMotion } from '../utils/gsapConfig';
import WhatsAppIcon from './WhatsAppIcon';

export interface BookingPreset {
  specialtyId?: Exclude<SpecialtyCategoryId, 'all'>;
  treatmentTitle?: string;
  doctorId?: string;
}

interface BookingFlowPanelProps {
  preset?: BookingPreset;
  onBookingConfirmed: (booking: ConfirmedBooking) => void;
  compact?: boolean;
}

const COMFORT_OPTIONS = [
  'Normal gentle visit',
  'I feel nervous · Please go extra slow & gentle',
  'I have tooth pain right now (Urgent)',
];

export default function BookingFlowPanel({
  preset,
  onBookingConfirmed,
  compact = false,
}: BookingFlowPanelProps) {
  const stepContentRef = useRef<HTMLDivElement>(null);

  const upcomingDates = useMemo(() => generateUpcomingDates(10), []);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(TREATMENTS[0].id);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('any');
  const [comfortOption, setComfortOption] = useState<string>(COMFORT_OPTIONS[0]);
  const [selectedDateIso, setSelectedDateIso] = useState<string>(upcomingDates[0]?.iso || '');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');

  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  // Sync incoming presets (e.g., clicking a specific treatment or doctor card)
  useEffect(() => {
    if (!preset) return;
    setConfirmed(null);

    if (preset.treatmentTitle) {
      const matched = TREATMENTS.find(
        (t) =>
          t.title.toLowerCase() === preset.treatmentTitle?.toLowerCase() ||
          t.category === preset.specialtyId
      );
      if (matched) {
        setSelectedTreatmentId(matched.id);
      }
    } else if (preset.specialtyId) {
      const matched = TREATMENTS.find((t) => t.category === preset.specialtyId);
      if (matched) {
        setSelectedTreatmentId(matched.id);
      }
    }

    if (preset.doctorId) {
      setSelectedDoctorId(preset.doctorId);
    }

    if (preset.treatmentTitle || preset.specialtyId) {
      setStep(2);
    } else {
      setStep(1);
    }
  }, [preset]);

  const activeTreatment =
    TREATMENTS.find((t) => t.id === selectedTreatmentId) || TREATMENTS[0];

  const activeDate =
    upcomingDates.find((d) => d.iso === selectedDateIso) || upcomingDates[0];

  const timeSlots = useMemo(
    () => (activeDate ? getAvailableTimeSlots(activeDate, activeTreatment.category) : []),
    [activeDate, activeTreatment.category]
  );

  // Keep selected slot valid when date or specialty changes
  useEffect(() => {
    if (!timeSlots.includes(selectedTimeSlot)) {
      setSelectedTimeSlot(timeSlots[0] || '');
    }
  }, [timeSlots, selectedTimeSlot]);

  // Smooth GSAP step micro-transition
  useEffect(() => {
    if (prefersReducedMotion() || !stepContentRef.current) return;
    gsap.fromTo(
      stepContentRef.current,
      { x: 10, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.34, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }, [step, confirmed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = patientName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }

    const digitsOnly = cleanPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setFormError('Please enter a valid phone or WhatsApp number (at least 7 digits).');
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Please enter a valid email address or leave it blank.');
      return;
    }

    setFormError('');

    const chosenDoctor = CLINICIANS.find((c) => c.id === selectedDoctorId);

    const newBooking: ConfirmedBooking = {
      id: `${Date.now()}`,
      reference: generateBookingReference(),
      specialtyId: activeTreatment.category,
      treatmentTitle: activeTreatment.title,
      doctorId: selectedDoctorId,
      doctorName: chosenDoctor ? chosenDoctor.name : 'First Available Specialist',
      comfortOption,
      dateIso: activeDate.iso,
      dateLabel: activeDate.fullLabel,
      timeSlot: selectedTimeSlot,
      patientName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    setConfirmed(newBooking);
    onBookingConfirmed(newBooking);
  };

  const resetForAnother = () => {
    setConfirmed(null);
    setStep(1);
    setNotes('');
    setFormError('');
  };

  if (confirmed) {
    const waUrl = buildWhatsAppUrl(buildAppointmentWhatsAppMessage(confirmed));
    return (
      <div ref={stepContentRef} className="space-y-6">
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-[#1D6F42] shrink-0 mt-0.5" />
          <div>
            <p className="font-mono tabular-nums text-xs font-medium text-[#2D5A47]">
              Booking Reserved · Ref {confirmed.reference}
            </p>
            <h3 className="font-editorial font-bold text-2xl text-[#171D1A] mt-1">
              Visit Reserved, {confirmed.patientName.split(' ')[0]}.
            </h3>
            <p className="text-sm text-[#525E57] mt-1">
              Send your summary on WhatsApp for instant confirmation &amp; directions.
            </p>
          </div>
        </div>

        {/* Receipt Summary */}
        <div className="rounded-xl border border-[#DAE2DC] bg-[#F2F5F2]/80 p-5 space-y-2.5 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-[#525E57]">Treatment</span>
            <span className="font-medium text-[#171D1A] text-right">
              {confirmed.treatmentTitle}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#525E57]">Specialist</span>
            <span className="font-medium text-[#171D1A] text-right">{confirmed.doctorName}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#525E57]">Date &amp; Time</span>
            <span className="font-mono tabular-nums font-medium text-[#171D1A] text-right">
              {confirmed.dateLabel} · {confirmed.timeSlot}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#525E57]">Comfort</span>
            <span className="text-[#171D1A] text-right">{confirmed.comfortOption}</span>
          </div>
        </div>

        {/* Primary WhatsApp Handoff + Calendar Export */}
        <div className="space-y-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-white bg-[#1D6F42] hover:bg-[#165934] rounded-lg transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Send Appointment Summary on WhatsApp</span>
          </a>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => downloadCalendarIcs(confirmed)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#171D1A] bg-[#FAFBF9] hover:bg-[#F2F5F2] border border-[#DAE2DC] rounded-lg transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#2D5A47]" />
              <span>Add to Calendar (.ics)</span>
            </button>

            <button
              type="button"
              onClick={resetForAnother}
              className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#525E57] hover:text-[#171D1A] bg-[#FAFBF9] hover:bg-[#F2F5F2] border border-[#DAE2DC] rounded-lg transition-colors cursor-pointer"
            >
              Book Another Visit
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Step Progress Indicator */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs text-[#525E57] mb-2">
          <span className="font-mono tabular-nums font-medium text-[#2D5A47]">
            Step 0{step} of 04
          </span>
          <span>
            {step === 1 && 'Choose Treatment'}
            {step === 2 && 'Specialist & Comfort'}
            {step === 3 && 'Date & Time Slot'}
            {step === 4 && 'Your Details'}
          </span>
        </div>
        <div className="h-1 w-full bg-[#E7EDE8] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#2D5A47] transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${step / 4})` }}
          />
        </div>
      </div>

      <div ref={stepContentRef}>
        {/* STEP 1: Treatment Selection */}
        {step === 1 && (
          <div className="space-y-4">
            <p className="text-xs font-semibold text-[#525E57]">
              Select a treatment · Same-day toothache slots available
            </p>
            <div
              className={`grid grid-cols-1 gap-2.5 ${
                compact ? 'max-h-[340px] overflow-y-auto pr-1' : 'max-h-[360px] overflow-y-auto pr-1'
              }`}
            >
              {TREATMENTS.map((item) => {
                const isSelected = item.id === selectedTreatmentId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedTreatmentId(item.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#2D5A47] bg-[#E5EFE9]/70'
                        : 'border-[#DAE2DC] bg-[#FAFBF9] hover:bg-[#F2F5F2]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[#171D1A]">{item.title}</span>
                      <span className="font-mono tabular-nums text-xs text-[#2D5A47] whitespace-nowrap shrink-0">
                        {item.startingFee}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-[#525E57] flex items-center gap-2">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.duration}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2D5A47] hover:bg-[#234738] rounded-lg transition-colors cursor-pointer"
              >
                <span>Continue to Specialist</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Clinician & Comfort Preference */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="text-xs text-[#525E57] bg-[#F2F5F2] px-3.5 py-2.5 rounded-lg border border-[#DAE2DC]">
              Selected: <span className="font-semibold text-[#171D1A]">{activeTreatment.title}</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#171D1A] mb-2">
                Preferred Specialist
              </label>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedDoctorId('any')}
                  className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                    selectedDoctorId === 'any'
                      ? 'border-[#2D5A47] bg-[#E5EFE9]/70'
                      : 'border-[#DAE2DC] bg-[#FAFBF9] hover:bg-[#F2F5F2]'
                  }`}
                >
                  <div className="text-sm font-semibold text-[#171D1A]">
                    First Available Specialist
                  </div>
                  <div className="text-xs text-[#525E57]">
                    Fastest scheduling matched to your chosen specialty
                  </div>
                </button>

                {CLINICIANS.map((doc) => {
                  const isSelected = selectedDoctorId === doc.id;
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => setSelectedDoctorId(doc.id)}
                      className={`text-left p-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-[#2D5A47] bg-[#E5EFE9]/70'
                          : 'border-[#DAE2DC] bg-[#FAFBF9] hover:bg-[#F2F5F2]'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#171D1A]">{doc.name}</div>
                        <div className="text-xs text-[#525E57]">{doc.role}</div>
                      </div>
                      <span className="font-mono tabular-nums text-[11px] text-[#2D5A47] whitespace-nowrap shrink-0">
                        {doc.nextAvailable}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#171D1A] mb-2">
                Comfort &amp; Anxiety Preference
              </label>
              <div className="grid grid-cols-1 gap-2">
                {COMFORT_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setComfortOption(opt)}
                    className={`text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                      comfortOption === opt
                        ? 'border-[#2D5A47] bg-[#E5EFE9]/70 text-[#171D1A] font-medium'
                        : 'border-[#DAE2DC] bg-[#FAFBF9] text-[#525E57] hover:text-[#171D1A]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#525E57] hover:text-[#171D1A] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2D5A47] hover:bg-[#234738] rounded-lg transition-colors cursor-pointer"
              >
                <span>Choose Date &amp; Time</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Date & Live Slot Picker */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-[#171D1A] mb-2.5">
                Choose Day (Open Mon–Sun)
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-1.5 sm:gap-2">
                {upcomingDates.slice(0, 10).map((d) => {
                  const isSelected = d.iso === activeDate.iso;
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setSelectedDateIso(d.iso)}
                      className={`py-2 sm:py-2.5 px-1 sm:px-1.5 rounded-lg border text-center transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#2D5A47] bg-[#2D5A47] text-white'
                          : 'border-[#DAE2DC] bg-[#FAFBF9] text-[#171D1A] hover:bg-[#F2F5F2]'
                      }`}
                    >
                      <div
                        className={`text-[10px] sm:text-[11px] ${
                          isSelected ? 'text-white/80' : 'text-[#525E57]'
                        }`}
                      >
                        {d.dayShort}
                      </div>
                      <div className="font-mono tabular-nums text-sm sm:text-base font-semibold mt-0.5">
                        {d.dateNum}
                      </div>
                      <div
                        className={`text-[10px] ${
                          isSelected ? 'text-white/80' : 'text-[#525E57]'
                        }`}
                      >
                        {d.monthShort}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2.5">
                <label className="text-xs font-semibold text-[#171D1A] inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#2D5A47]" />
                  <span>Available Times · {activeDate.fullLabel}</span>
                </label>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {timeSlots.map((slot) => {
                  const isSelected = slot === selectedTimeSlot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTimeSlot(slot)}
                      className={`py-2.5 px-2 sm:px-3 rounded-lg border font-mono tabular-nums text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#2D5A47] bg-[#E5EFE9] text-[#171D1A]'
                          : 'border-[#DAE2DC] bg-[#FAFBF9] text-[#525E57] hover:text-[#171D1A] hover:bg-[#F2F5F2]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#525E57] hover:text-[#171D1A] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                disabled={!selectedTimeSlot}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2D5A47] hover:bg-[#234738] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
              >
                <span>Enter Your Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Patient Details & Confirm */}
        {step === 4 && (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="rounded-lg bg-[#F2F5F2] border border-[#DAE2DC] px-3.5 py-2.5 text-xs text-[#525E57] flex flex-wrap items-center justify-between gap-2">
              <span className="font-medium text-[#171D1A]">{activeTreatment.title}</span>
              <span className="font-mono tabular-nums text-[#2D5A47]">
                {activeDate.fullLabel} · {selectedTimeSlot}
              </span>
            </div>

            <div>
              <label
                htmlFor={compact ? 'drawer-name' : 'inline-name'}
                className="block text-xs font-semibold text-[#171D1A] mb-1.5"
              >
                Full Name *
              </label>
              <input
                id={compact ? 'drawer-name' : 'inline-name'}
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="e.g., Ananya Sharma"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DAE2DC] bg-[#FAFBF9] text-[#171D1A] placeholder:text-[#525E57]/60 focus:border-[#2D5A47]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor={compact ? 'drawer-phone' : 'inline-phone'}
                  className="block text-xs font-semibold text-[#171D1A] mb-1.5"
                >
                  Mobile / WhatsApp Number *
                </label>
                <input
                  id={compact ? 'drawer-phone' : 'inline-phone'}
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98450 12345"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DAE2DC] bg-[#FAFBF9] text-[#171D1A] placeholder:text-[#525E57]/60 focus:border-[#2D5A47]"
                />
              </div>

              <div>
                <label
                  htmlFor={compact ? 'drawer-email' : 'inline-email'}
                  className="block text-xs font-semibold text-[#171D1A] mb-1.5"
                >
                  Email (optional)
                </label>
                <input
                  id={compact ? 'drawer-email' : 'inline-email'}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DAE2DC] bg-[#FAFBF9] text-[#171D1A] placeholder:text-[#525E57]/60 focus:border-[#2D5A47]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={compact ? 'drawer-notes' : 'inline-notes'}
                className="block text-xs font-semibold text-[#171D1A] mb-1.5"
              >
                Any tooth pain or question? (optional)
              </label>
              <textarea
                id={compact ? 'drawer-notes' : 'inline-notes'}
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tooth sensitivity, pain, or a quick question..."
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#DAE2DC] bg-[#FAFBF9] text-[#171D1A] placeholder:text-[#525E57]/60 focus:border-[#2D5A47] resize-none"
              />
            </div>

            {formError && (
              <p role="alert" className="text-xs font-medium text-[#9B2C2C] bg-[#FDF2F2] border border-[#F5C6C6] rounded-lg px-3 py-2">
                {formError}
              </p>
            )}

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#525E57] hover:text-[#171D1A] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2D5A47] hover:bg-[#234738] rounded-lg transition-colors cursor-pointer"
              >
                <span>Reserve Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
