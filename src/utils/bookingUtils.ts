import { CLINIC_INFO } from '../data/dentalData';

export interface ConfirmedBooking {
  id: string;
  reference: string;
  specialtyId: string;
  treatmentTitle: string;
  doctorId: string;
  doctorName: string;
  comfortOption: string;
  dateIso: string;
  dateLabel: string;
  timeSlot: string;
  patientName: string;
  phone: string;
  email: string;
  notes: string;
  createdAt: string;
}

export interface BookableDate {
  iso: string;
  dayShort: string;
  dateNum: string;
  monthShort: string;
  fullLabel: string;
  isToday: boolean;
  isSaturday: boolean;
}

const STORAGE_KEY = 'solvay_dental_bookings_v1';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encoded}`;
}

export function buildAppointmentWhatsAppMessage(booking: ConfirmedBooking): string {
  const lines = [
    `Hi Solvay Dental, I just booked an appointment online:`,
    ``,
    `Booking ID: ${booking.reference}`,
    `Treatment: ${booking.treatmentTitle}`,
    `Doctor: ${booking.doctorName}`,
    `Date & Time: ${booking.dateLabel} at ${booking.timeSlot}`,
    `Comfort Preference: ${booking.comfortOption}`,
    `Patient: ${booking.patientName} (${booking.phone})`,
  ];
  if (booking.notes.trim()) {
    lines.push(`Note: ${booking.notes.trim()}`);
  }
  lines.push(``, `Please confirm my slot on WhatsApp. Thank you!`);
  return lines.join('\n');
}

export function generateBookingReference(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `SLV-${randomDigits}`;
}

export function generateUpcomingDates(count = 10): BookableDate[] {
  const dates: BookableDate[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  const dayFormatter = new Intl.DateTimeFormat('en-IN', { weekday: 'short' });
  const monthFormatter = new Intl.DateTimeFormat('en-IN', { month: 'short' });
  const fullFormatter = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  });

  for (let offset = 0; offset < count; offset += 1) {
    const candidate = new Date(cursor);
    candidate.setDate(cursor.getDate() + offset);
    const dayOfWeek = candidate.getDay();

    const iso = candidate.toISOString().slice(0, 10);
    dates.push({
      iso,
      dayShort: offset === 0 ? 'Today' : dayFormatter.format(candidate),
      dateNum: String(candidate.getDate()),
      monthShort: monthFormatter.format(candidate),
      fullLabel: fullFormatter.format(candidate),
      isToday: offset === 0,
      isSaturday: dayOfWeek === 0, // Sunday has shorter morning hours
    });
  }

  return dates;
}

export function getAvailableTimeSlots(date: BookableDate, specialtyId: string): string[] {
  if (date.isSaturday) {
    return ['10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM'];
  }
  if (date.isToday) {
    if (specialtyId === 'emergency') {
      return ['11:00 AM', '01:00 PM', '04:00 PM', '06:30 PM'];
    }
    return ['02:30 PM', '04:30 PM', '06:30 PM', '07:30 PM'];
  }
  return ['09:30 AM', '11:00 AM', '12:30 PM', '03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM'];
}

export function loadSavedBookings(): ConfirmedBooking[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookings(bookings: ConfirmedBooking[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Gracefully ignore storage quota or private browsing errors
  }
}

function parseSlotTo24Hour(timeSlot: string): { hour: number; minute: number } {
  const match = timeSlot.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return { hour: 10, minute: 0 };
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const period = match[3]?.toUpperCase();
  if (period === 'PM' && hour < 12) hour += 12;
  if (period === 'AM' && hour === 12) hour = 0;
  return { hour, minute };
}

export function downloadCalendarIcs(booking: ConfirmedBooking): void {
  const [year, month, day] = booking.dateIso.split('-');
  const { hour, minute } = parseSlotTo24Hour(booking.timeSlot);
  const startDate = new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    hour,
    minute
  );
  const endDate = new Date(startDate.getTime() + 45 * 60 * 1000);

  const formatIcs = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(
      2,
      '0'
    )}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Solvay Dental//Appointment//EN',
    'BEGIN:VEVENT',
    `UID:${booking.reference}@solvaydental.in`,
    `DTSTART:${formatIcs(startDate)}`,
    `DTEND:${formatIcs(endDate)}`,
    `SUMMARY:Solvay Dental — ${booking.treatmentTitle}`,
    `LOCATION:${CLINIC_INFO.addressLine1}, ${CLINIC_INFO.addressLine2}`,
    `DESCRIPTION:Booking ID: ${booking.reference}\\nDoctor: ${booking.doctorName}\\nComfort: ${booking.comfortOption}\\nPhone: ${CLINIC_INFO.phoneDisplay}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `solvay-dental-${booking.reference.toLowerCase()}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
