export type SpecialtyCategoryId =
  | 'all'
  | 'preventive'
  | 'cosmetic'
  | 'implants'
  | 'orthodontics'
  | 'restorative'
  | 'periodontics'
  | 'pediatric'
  | 'emergency';

export interface TreatmentItem {
  id: string;
  code: string;
  category: Exclude<SpecialtyCategoryId, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  duration: string;
  startingFee: string;
  comfortProtocol: string;
  archZoneId: string;
  featured?: boolean;
  whatsappPrompt: string;
}

export interface Clinician {
  id: string;
  name: string;
  credentials: string;
  role: string;
  specialties: string[];
  experience: string;
  languages: string;
  nextAvailable: string;
  bio: string;
  image: string;
  whatsappPrompt: string;
}

export interface SmileCase {
  id: string;
  title: string;
  procedure: string;
  timeline: string;
  clinician: string;
  patientNote: string;
  beforeSummary: string;
  afterSummary: string;
  beforeShade: string;
  afterShade: string;
  metrics: { label: string; value: string }[];
  image: string;
  visualPreset: 'veneers' | 'aligners' | 'implant';
}

export interface ArchZone {
  id: string;
  label: string;
  regionName: string;
  toothRange: string;
  summary: string;
  commonSymptoms: string[];
  recommendedTreatments: string[];
  comfortNote: string;
  primaryCategory: Exclude<SpecialtyCategoryId, 'all'>;
  whatsappPrompt: string;
}

export interface JourneyStage {
  index: string;
  id: string;
  title: string;
  duration: string;
  headline: string;
  description: string;
  clinicalDetail: string;
  svgCaption: string;
}

export interface PatientReview {
  id: string;
  patientName: string;
  roleAndCity: string;
  procedure: string;
  clinician: string;
  quote: string;
  outcome: string;
  dateLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface WhatsAppTopic {
  id: string;
  title: string;
  subtitle: string;
  responseEstimate: string;
  message: string;
}

export const CLINIC_INFO = {
  name: 'Solvay Dental',
  tagline: 'Painless Modern Dental Care · Bengaluru',
  phoneDisplay: '+91 80 4120 8890',
  phoneRaw: '+918041208890',
  whatsappNumber: '918041208890',
  email: 'care@solvaydental.in',
  addressLine1: '100 Feet Road, Indiranagar',
  addressLine2: 'Bengaluru, Karnataka 560038',
  directionsUrl: 'https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru',
  hours: [
    { days: 'Mon – Sat', time: '09:00 AM – 08:30 PM' },
    { days: 'Sunday', time: '10:00 AM – 02:00 PM' },
    { days: 'Toothache Relief', time: 'Same-Day Slots Daily' },
  ],
  coordinatorName: 'Sneha Rao',
  coordinatorRole: 'Care Coordinator',
  ratingScore: '4.9',
  ratingCount: '1,200+ happy patients',
};

export const HERO_IMAGE = '/src/assets/images/hero_dental_suite_1796448826458.jpg';
export const SMILE_EDITORIAL_IMAGE = '/src/assets/images/smile_veneers_editorial_1796448828371.jpg';

export const SPECIALTY_TABS: { id: SpecialtyCategoryId; label: string }[] = [
  { id: 'all', label: 'All Treatments' },
  { id: 'preventive', label: 'Cleaning & Checkup' },
  { id: 'cosmetic', label: 'Smile Makeover' },
  { id: 'implants', label: 'Dental Implants' },
  { id: 'orthodontics', label: 'Braces & Aligners' },
  { id: 'restorative', label: 'Root Canal & Caps' },
  { id: 'periodontics', label: 'Gum Care' },
  { id: 'pediatric', label: 'Kids Dentist' },
  { id: 'emergency', label: 'Toothache / Urgent' },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'guided-biofilm-hygiene',
    code: '01',
    category: 'preventive',
    categoryLabel: 'Cleaning & Checkup',
    title: 'Gentle Deep Cleaning & Checkup',
    summary: 'Warm-water stain & plaque removal · Full digital scan · Zero scraping',
    duration: '40 mins',
    startingFee: '₹1,200',
    comfortProtocol: 'Zero sensitivity',
    archZoneId: 'periodontal-line',
    featured: true,
    whatsappPrompt:
      'Hi Solvay Dental, I want to book a Gentle Deep Cleaning & Dental Checkup. Please share available slots.',
  },
  {
    id: 'porcelain-veneers',
    code: '02',
    category: 'cosmetic',
    categoryLabel: 'Smile Makeover',
    title: 'Natural Smile Veneers & Gap Closure',
    summary: 'Fixes chips, gaps & deep stains · Preview smile before starting',
    duration: '2 visits',
    startingFee: '₹12,500 / tooth',
    comfortProtocol: 'Natural tooth safe',
    archZoneId: 'upper-anterior',
    featured: true,
    whatsappPrompt:
      'Hi Solvay Dental, I want to know more about Smile Veneers and gap closure pricing.',
  },
  {
    id: 'ceramic-implants',
    code: '03',
    category: 'implants',
    categoryLabel: 'Dental Implants',
    title: 'Permanent Fixed Dental Implants',
    summary: 'Permanent fixed teeth · 3D-guided placement · Fast healing',
    duration: '45 mins',
    startingFee: '₹28,000',
    comfortProtocol: 'No-stitch method',
    archZoneId: 'lower-molars',
    featured: true,
    whatsappPrompt:
      'Hi Solvay Dental, I am looking for Dental Implants for missing teeth and would like to check appointment timings.',
  },
  {
    id: 'clear-aligners',
    code: '04',
    category: 'orthodontics',
    categoryLabel: 'Braces & Aligners',
    title: 'Invisible Clear Aligners & Braces',
    summary: 'Removable clear trays · Straightens crooked teeth · Zero wires',
    duration: '6–12 months',
    startingFee: '₹45,000',
    comfortProtocol: '3D scan · No putty',
    archZoneId: 'lower-anterior',
    whatsappPrompt:
      'Hi Solvay Dental, I want to ask about Invisible Clear Aligners and schedule a 3D scan.',
  },
  {
    id: 'microscope-endodontics',
    code: '05',
    category: 'restorative',
    categoryLabel: 'Root Canal & Caps',
    title: 'Single-Sitting Painless Root Canal',
    summary: 'Stops tooth pain fast · Magnified precision · Natural ceramic cap',
    duration: '60 mins',
    startingFee: '₹4,500',
    comfortProtocol: 'Done in 1 visit',
    archZoneId: 'upper-molars',
    whatsappPrompt:
      'Hi Solvay Dental, I need information and pricing for a Painless Root Canal and tooth cap.',
  },
  {
    id: 'laser-periodontics',
    code: '06',
    category: 'periodontics',
    categoryLabel: 'Gum Care',
    title: 'Bleeding Gums & Laser Care',
    summary: 'Stops bleeding & bad breath · Gentle laser · Same-day recovery',
    duration: '45 mins',
    startingFee: '₹2,800',
    comfortProtocol: 'No cuts or stitches',
    archZoneId: 'periodontal-line',
    whatsappPrompt:
      'Hi Solvay Dental, I have bleeding or sensitive gums and would like to book a gum checkup.',
  },
  {
    id: 'gentle-pediatric',
    code: '07',
    category: 'pediatric',
    categoryLabel: 'Kids Dentist',
    title: 'Friendly Kids & Family Care',
    summary: 'Fear-free checkups · Cavity protection shield · Parents beside chair',
    duration: '30 mins',
    startingFee: '₹600',
    comfortProtocol: 'Child-friendly doctor',
    archZoneId: 'upper-premolars',
    whatsappPrompt:
      'Hi Solvay Dental, I would like to book a friendly dental checkup for my child.',
  },
  {
    id: 'same-day-emergency',
    code: '08',
    category: 'emergency',
    categoryLabel: 'Toothache / Urgent',
    title: 'Same-Day Toothache & Broken Tooth',
    summary: 'Immediate pain relief · Broken tooth repair · Priority walk-in slots',
    duration: '30 mins',
    startingFee: '₹600',
    comfortProtocol: 'Same-day priority',
    archZoneId: 'upper-anterior',
    whatsappPrompt:
      'Urgent: I have tooth pain / a broken tooth and need a same-day appointment at Solvay Dental.',
  },
  {
    id: 'clinical-whitening',
    code: '09',
    category: 'cosmetic',
    categoryLabel: 'Smile Makeover',
    title: 'Safe In-Clinic Teeth Whitening',
    summary: 'Up to 5 shades brighter · Removes coffee & tea stains in 1 hour',
    duration: '50 mins',
    startingFee: '₹6,500',
    comfortProtocol: 'Safe for sensitive teeth',
    archZoneId: 'upper-anterior',
    whatsappPrompt:
      'Hi Solvay Dental, I want to book a Safe Teeth Whitening session. When are you free?',
  },
];

export const SMILE_CASES: SmileCase[] = [
  {
    id: 'case-veneers',
    title: 'Natural Smile Veneers',
    procedure: '6 Front Veneers',
    timeline: '7 Days · 2 Visits',
    clinician: 'Dr. Elena Meier',
    patientNote: 'Chipped edges & stains fixed naturally.',
    beforeSummary: 'Uneven edges · Tea & coffee stains · Front gap',
    afterSummary: 'Smooth natural white · Closed gap · Balanced smile',
    beforeShade: 'Stained & uneven',
    afterShade: 'Natural white',
    metrics: [
      { label: 'Natural Tooth', value: '96% Kept' },
      { label: 'Visits', value: '2' },
      { label: 'Thickness', value: '0.3 mm' },
    ],
    image: SMILE_EDITORIAL_IMAGE,
    visualPreset: 'veneers',
  },
  {
    id: 'case-aligners',
    title: 'Invisible Clear Aligners',
    procedure: 'Upper & Lower Trays',
    timeline: '7 Months · 4 Check-ins',
    clinician: 'Dr. Mei Lin',
    patientNote: 'Crooked teeth straightened with zero wires.',
    beforeSummary: 'Crowded front teeth · Uneven bite',
    afterSummary: 'Straight smile line · Comfortable chewing',
    beforeShade: 'Crowded',
    afterShade: 'Aligned',
    metrics: [
      { label: 'Clear Trays', value: '18' },
      { label: 'Clinic Visits', value: '4' },
      { label: 'Metal Wires', value: 'None' },
    ],
    image: SMILE_EDITORIAL_IMAGE,
    visualPreset: 'aligners',
  },
  {
    id: 'case-implant',
    title: 'Single Fixed Implant',
    procedure: 'Implant + Ceramic Cap',
    timeline: 'Gentle Keyhole Placement',
    clinician: 'Dr. Lukas Weber',
    patientNote: 'Missing tooth replaced permanently.',
    beforeSummary: 'Missing tooth gap · Discomfort while chewing',
    afterSummary: 'Permanent fixed tooth · Natural gum finish',
    beforeShade: 'Missing tooth',
    afterShade: 'Fixed tooth',
    metrics: [
      { label: 'Time', value: '40 min' },
      { label: 'Stitches', value: '0' },
      { label: 'Bite Strength', value: '100%' },
    ],
    image: SMILE_EDITORIAL_IMAGE,
    visualPreset: 'implant',
  },
];

export const ARCH_ZONES: ArchZone[] = [
  {
    id: 'upper-anterior',
    label: 'Upper Front Teeth',
    regionName: 'Main Smile Area',
    toothRange: '6 Upper Front Teeth',
    summary: 'Fast fixes for chips, gaps, stains, and uneven front edges.',
    commonSymptoms: ['Chipped or broken edge', 'Gaps or yellow stains', 'Uneven shape'],
    recommendedTreatments: ['Natural Smile Veneers', 'Safe Teeth Whitening', 'Same-Day Chip Repair'],
    comfortNote: 'Preview your new smile on screen before we start.',
    primaryCategory: 'cosmetic',
    whatsappPrompt:
      'Hi Solvay Dental, I have a question about fixing my upper front teeth (whitening, gap closure, or veneers).',
  },
  {
    id: 'upper-premolars',
    label: 'Upper Side Teeth',
    regionName: 'Smile Sides',
    toothRange: '4 Upper Side Teeth',
    summary: 'Neat tooth-coloured fillings, clear aligners, and kids cavity shields.',
    commonSymptoms: ['Food getting stuck', 'Old dark fillings', 'Side crowding'],
    recommendedTreatments: ['Invisible Clear Aligners', 'Tooth-Coloured Fillings', 'Kids Cavity Shield'],
    comfortNote: 'Quick 3D camera scan—no messy bite trays.',
    primaryCategory: 'orthodontics',
    whatsappPrompt:
      'Hi Solvay Dental, I want to check treatment options for my upper side teeth.',
  },
  {
    id: 'upper-molars',
    label: 'Upper Back Teeth',
    regionName: 'Chewing Teeth',
    toothRange: 'Upper Back & Wisdom',
    summary: 'Single-sitting painless root canals, strong caps, and wisdom tooth relief.',
    commonSymptoms: ['Pain while chewing', 'Hot / cold sensitivity', 'Wisdom tooth pain'],
    recommendedTreatments: ['Single-Sitting Root Canal', 'Ceramic Tooth Cap', 'Wisdom Tooth Care'],
    comfortNote: 'Soothing numbing gel first for completely pain-free care.',
    primaryCategory: 'restorative',
    whatsappPrompt:
      'Hi Solvay Dental, I am having pain or sensitivity in my upper back teeth and need a checkup.',
  },
  {
    id: 'lower-anterior',
    label: 'Lower Front Teeth',
    regionName: 'Lower Alignment',
    toothRange: '6 Lower Front Teeth',
    summary: 'Straightens lower crowding and clears hard tartar gently.',
    commonSymptoms: ['Overlapping teeth', 'Hard yellow buildup', 'Rough edges'],
    recommendedTreatments: ['Invisible Clear Aligners', 'Gentle Deep Cleaning', 'Smooth Polishing'],
    comfortNote: 'Warm-water cleaning with zero harsh scraping.',
    primaryCategory: 'orthodontics',
    whatsappPrompt:
      'Hi Solvay Dental, my lower front teeth are crowded or have buildup. Can I book a checkup?',
  },
  {
    id: 'lower-molars',
    label: 'Lower Back Teeth',
    regionName: 'Bite Support',
    toothRange: 'Lower Back Teeth',
    summary: 'Permanent fixed dental implants for missing teeth and night guards.',
    commonSymptoms: ['Missing back tooth', 'Night grinding', 'Loose old cap'],
    recommendedTreatments: ['Permanent Dental Implants', 'Night Guard', 'Ceramic Bridge'],
    comfortNote: '3D-guided placement with fast, smooth recovery.',
    primaryCategory: 'implants',
    whatsappPrompt:
      'Hi Solvay Dental, I have a missing lower back tooth and want to know about dental implants.',
  },
  {
    id: 'periodontal-line',
    label: 'Gums & Roots',
    regionName: 'Gum Health',
    toothRange: 'Full Gumline',
    summary: 'Stitch-free laser care stops bleeding gums, swelling, and bad breath.',
    commonSymptoms: ['Bleeding while brushing', 'Swollen gums', 'Bad breath'],
    recommendedTreatments: ['Gentle Deep Cleaning', 'Laser Gum Care', 'Sensitivity Shield'],
    comfortNote: 'No cuts, no stitches—back to work the same day.',
    primaryCategory: 'periodontics',
    whatsappPrompt:
      'Hi Solvay Dental, I have bleeding or sensitive gums and want to book a gentle cleaning.',
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    index: '01',
    id: 'diagnostics',
    title: '3D Digital Checkup',
    duration: '15 mins',
    headline: 'See every tooth clearly on screen.',
    description: 'Fast digital scan · Low-dose X-ray · Simple explanation with zero pressure.',
    clinicalDetail: 'No messy bite molds · Live screen walkthrough',
    svgCaption: 'Step 01 · Digital 3D scan spots issues early',
  },
  {
    index: '02',
    id: 'blueprint',
    title: 'Clear Plan & Upfront ₹ Cost',
    duration: 'Written Estimate',
    headline: 'Exact ₹ price & timeline before we start.',
    description: 'Clear options compared · Written cost sheet sent to your WhatsApp · Zero hidden fees.',
    clinicalDetail: 'Transparent Indian clinic pricing · No surprises',
    svgCaption: 'Step 02 · Exact treatment plan & fit mapped',
  },
  {
    index: '03',
    id: 'treatment',
    title: 'Gentle, Pain-Free Care',
    duration: 'Private Room',
    headline: 'Built for patients who fear dental pain.',
    description: 'Soothing numbing gel first · Unhurried pace · Pause anytime with a hand raise.',
    clinicalDetail: 'Extra-gentle numbing · 100% sterilised tools',
    svgCaption: 'Step 03 · Strong natural restoration placed gently',
  },
  {
    index: '04',
    id: 'longevity',
    title: 'Direct WhatsApp Aftercare',
    duration: '5-Yr Warranty',
    headline: 'Direct WhatsApp help even after you go home.',
    description: 'Quick coordinator replies · Easy follow-ups · 5-year warranty on implants & caps.',
    clinicalDetail: '5-year warranty · Direct WhatsApp support',
    svgCaption: 'Step 04 · Protected teeth & healthy gums',
  },
];

export const CLINICIANS: Clinician[] = [
  {
    id: 'dr-elena-meier',
    name: 'Dr. Elena Meier',
    credentials: 'BDS, MDS · Cosmetic & Veneers',
    role: 'Lead Smile Specialist',
    specialties: ['Smile Veneers', 'Whitening', 'Natural Caps'],
    experience: '14 yrs experience',
    languages: 'English · Hindi · German',
    nextAvailable: 'Tomorrow, 10:00 AM',
    bio: '14 yrs · Natural smile makeovers & gentle checkups.',
    image: '/src/assets/images/doctor_elena_meier_1796448828148.jpg',
    whatsappPrompt: 'Hi Solvay Dental, I would like to book a consultation with Dr. Elena Meier.',
  },
  {
    id: 'dr-lukas-weber',
    name: 'Dr. Lukas Weber',
    credentials: 'BDS, MDS · Implants & Root Canal',
    role: 'Senior Implant & Painless RCT Lead',
    specialties: ['Dental Implants', '1-Sitting RCT', 'Urgent Pain'],
    experience: '16 yrs experience',
    languages: 'English · Hindi · Kannada',
    nextAvailable: 'Today, 04:00 PM',
    bio: '16 yrs · Painless single-sitting root canals & fixed implants.',
    image: '/src/assets/images/doctor_lukas_weber_1796448829035.jpg',
    whatsappPrompt: 'Hi Solvay Dental, I want to book an implant or root canal visit with Dr. Lukas Weber.',
  },
  {
    id: 'dr-mei-lin',
    name: 'Dr. Mei Lin',
    credentials: 'BDS, MDS · Aligners & Kids Care',
    role: 'Clear Aligner & Family Dentist',
    specialties: ['Clear Aligners', 'Kids Dentistry', 'Gum Care'],
    experience: '11 yrs experience',
    languages: 'English · Hindi · Tamil',
    nextAvailable: 'Tomorrow, 11:30 AM',
    bio: '11 yrs · Invisible aligners & fear-free kids dental care.',
    image: '/src/assets/images/doctor_clara_lin_1796448829997.jpg',
    whatsappPrompt: 'Hi Solvay Dental, I would like to book an aligner or family visit with Dr. Mei Lin.',
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    patientName: 'Ananya Sharma',
    roleAndCity: 'Indiranagar, Bengaluru',
    procedure: 'Smile Veneers',
    clinician: 'Dr. Elena Meier',
    quote:
      'Saw a preview before starting. Zero pain, completely natural look—fixed my chipped front teeth in 2 easy visits.',
    outcome: '2 visits · Zero pain · Natural look',
    dateLabel: 'Verified patient',
  },
  {
    id: 'rev-2',
    patientName: 'Rohan Kulkarni',
    roleAndCity: 'Koramangala, Bengaluru',
    procedure: 'Painless Root Canal',
    clinician: 'Dr. Lukas Weber',
    quote:
      'Messaged on WhatsApp at 9 AM with severe toothache. Got a slot in 3 minutes and finished my root canal painlessly in one sitting.',
    outcome: 'Seen same morning · 1-sitting relief',
    dateLabel: 'Verified patient',
  },
  {
    id: 'rev-3',
    patientName: 'Priya & Aarav Nair',
    roleAndCity: 'HSR Layout, Bengaluru',
    procedure: 'Kids Care & Aligners',
    clinician: 'Dr. Mei Lin',
    quote:
      'My 8-year-old son stopped fearing dentists after one visit with Dr. Mei Lin. Warm, patient, and spotless clinic.',
    outcome: 'Fear-free kids visit · Clear aligners started',
    dateLabel: 'Verified patient',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-pain',
    category: 'Comfort',
    question: 'Will my dental treatment hurt?',
    answer:
      'No. We apply soothing numbing gel first, use extra-gentle numbing, and go at your pace. You can also select "Go extra slow & gentle" while booking.',
  },
  {
    id: 'faq-whatsapp',
    category: 'WhatsApp',
    question: 'How fast do you reply on WhatsApp?',
    answer:
      'Within 3–5 minutes during clinic hours. Ask for ₹ fees, same-day toothache slots, or share an X-ray directly with Sneha.',
  },
  {
    id: 'faq-emergency',
    category: 'Toothache',
    question: 'Do you take same-day toothache or broken tooth visits?',
    answer:
      'Yes—every day including Sunday mornings. Tap WhatsApp or book "Same-Day Toothache" online for priority relief.',
  },
  {
    id: 'faq-pricing',
    category: 'Transparent Fees',
    question: 'Will I know the exact ₹ cost before treatment starts?',
    answer:
      'Yes. You always get a clear written ₹ estimate upfront before any procedure starts—zero hidden charges, plus valid bills for corporate insurance reimbursement.',
  },
  {
    id: 'faq-all-ages',
    category: 'All Ages',
    question: 'Do you treat kids, adults, implants, and aligners in one clinic?',
    answer:
      'Yes. Cosmetic, painless root canal, dental implants, clear aligners, and kids dentistry are all handled under one roof in Indiranagar.',
  },
];

export const WHATSAPP_TOPICS: WhatsAppTopic[] = [
  {
    id: 'wa-emergency',
    title: 'Same-Day Toothache Relief',
    subtitle: 'Pain, swelling, or broken tooth',
    responseEstimate: '~3 min reply',
    message:
      'Hi Solvay Dental, I have tooth pain / an urgent dental issue. Do you have a same-day slot available today?',
  },
  {
    id: 'wa-first-visit',
    title: 'Book Checkup & Cleaning',
    subtitle: 'Deep cleaning & digital checkup',
    responseEstimate: '~4 min reply',
    message:
      'Hi Solvay Dental, I want to book a dental checkup and gentle deep cleaning. Please share available timings.',
  },
  {
    id: 'wa-cosmetic',
    title: 'Aligners, Veneers & Whitening',
    subtitle: 'Check ₹ prices & smile preview',
    responseEstimate: '~4 min reply',
    message:
      'Hi Solvay Dental, I want to know the ₹ cost and consultation slots for clear aligners, whitening, or smile veneers.',
  },
  {
    id: 'wa-implants',
    title: 'Root Canal & Dental Implants',
    subtitle: 'Painless 1-sitting & fixed teeth',
    responseEstimate: '~4 min reply',
    message:
      'Hi Solvay Dental, I want to ask about painless root canal or permanent dental implants and check appointment slots.',
  },
];
