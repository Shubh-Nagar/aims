// Institutional facts. All values taken from amaltasmedicalcollege.in.
export const site = {
  name: 'Amaltas Institute of Medical Sciences',
  shortName: 'AIMS',
  parent: 'Amaltas Educational Welfare Society',
  tagline: 'A Sprawling Medical Campus',
  heroKicker: '45+ acres of medical education excellence',
  address: 'Amaltas Medical College and Hospital Campus, Dewas, Madhya Pradesh - 455001',
  locality: 'Village Bangar, Dewas-Ujjain Highway — 8 km from Dewas',
  phone: '07272-426505',
  phoneHref: 'tel:+917272426505',
  // Shown in the header top bar and the mobile menu only.
  headerPhone: '9977544111',
  headerPhoneHref: 'tel:+919977544111',
  email: 'medical@amaltasgroup.co.in',
  // Admissions office contact, shown on /admission.
  admissionPhone: '9977544111',
  admissionPhoneHref: 'tel:+919977544111',
  admissionEmail: 'admissionmanager@amaltasuniversity.in',
  // Every enquiry form opens WhatsApp addressed to this number (country code, digits only).
  whatsapp: '919977544111',
  whatsappDisplay: '+91 99775 44111',
  mapsLink: 'https://maps.app.goo.gl/eAeYWQHuBTNvmDiK9',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.9818015611695!2d75.96934018885497!3d23.02444040000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396374403e555555%3A0xbb515b17db0c3f77!2sAmaltas%20Hospital%20Dewas%20%7C%20Hospital%20in%20Dewas!5e0!3m2!1sen!2sin!4v1720865798738!5m2!1sen!2sin',
  // Placeholders until the college's real profile URLs are known. Only
  // entries that point at an actual profile (a path past the domain) are
  // rendered — a bare homepage link sends visitors nowhere useful.
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'Twitter', href: 'https://twitter.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
  ].filter((social) => new URL(social.href).pathname.length > 1),
}

// Anti-ragging helplines, as published on the current site.
export const helplines = {
  tollFree: '1800-180-5522',
  numbers: ['9752440111', '9752443111', '07272-426500'],
}

// Anti-ragging measures, from the institute's 2026 UGC inspection presentation.
export const antiRaggingMeasures = [
  'Regular monitoring by the Anti-Ragging Committee and Anti-Ragging Squad',
  'CCTV monitoring',
  'Talks and seminars held as part of an awareness campaign',
  'Guest lectures by eminent personalities and the SP, Dewas, on the ill effects of ragging',
  'Anti-ragging posters placed in the college, hospital and hostels',
  'Mentorship and counselling sessions',
]

export const stats = [
  { value: 418, suffix: '', label: 'Seats', note: 'MBBS, MD / MS and DM / MCh' },
  { value: 100, suffix: '%', label: 'Placement percentile', note: 'Reported by the institute' },
  { value: 537, suffix: '', label: 'Teachers', note: 'Teaching faculty on roll' },
  { value: 45, suffix: '+ acres', label: 'Campus', note: 'Village Bangar, Dewas' },
]

// Copy for the full-bleed quote band on the homepage. The line is lifted
// verbatim from the Founder Chairman's published message in
// src/data/leadership.js, and `href` points at the page carrying that message
// in full — so the band reads as an excerpt with a route back to its source
// rather than a decontextualised line. Never put words here that the named
// person did not actually publish.
export const campusQuote = {
  quote:
    'Amaltas means Cassia fistula — the golden shower tree. It blooms fully, without hesitation, transforming its surroundings.',
  name: 'Shri Suresh Singh Bhadoria',
  role: 'Founder Chairman',
  href: '/founder-chairman',
  image: '/images/campus/night.jpg',
}

// Regulator and accreditation marks shown in the homepage hero.
export const recognitions = [
  { label: 'National Medical Commission', logo: '/images/recognition/nmc.png' },
  { label: 'University Grants Commission', logo: '/images/recognition/ugc.png' },
  { label: 'Indian Nursing Council', logo: '/images/recognition/inc.png' },
  { label: 'Madhya Pradesh Private University Regulatory Commission', logo: '/images/recognition/mppurc.png' },
  { label: 'NABH accredited', logo: '/images/recognition/nabh.png' },
  { label: 'NABL accredited', logo: '/images/recognition/nabl.png' },
]

export const accreditations = [
  { label: 'Certificate of CMHO', href: '/documents/certificates/CMHO-Certificate.pdf' },
  { label: 'Certification of ISO', href: '/documents/certificates/ISO-9001-Certificate.pdf' },
  { label: 'Certificate of NABH Accreditation', href: '/documents/certificates/NABH-Certificate-2025.pdf' },
  { label: 'Certificate of NABL Accreditation', href: '/documents/certificates/NABL-Certificate-MC-5580.pdf' },
  { label: 'Awards & Achievements', href: '/documents/Awards-and-Achievement.pdf' },
]

// Scrolling admissions strip, migrated from the marquee on the current site's
// homepage. `href` items open the published PDF; the first is plain text there.
export const admissionNotices = [
  { label: 'Admission Open for 2026-27' },
  {
    label: 'Fees of MBBS, Post Graduate & Speciality Courses',
    href: '/documents/fees/Fees-Letter-MBBS-PG-Speciality-2026.pdf',
  },
  {
    label: 'Fees of Super Speciality Courses & Stipend',
    href: 'https://amaltasmedicalcollege.in/wp-content/uploads/2026/08/AIMS.DN_.2026.464-dated-18.08.2026.pdf',
  },
  {
    label: 'Documents Checklist (for UG Counselling 2026-27)',
    href: 'https://amaltasmedicalcollege.in/wp-content/uploads/2026/08/Documents-Checklist.pdf',
  },
]

export const applySteps = [
  {
    title: 'You enquire',
    body: 'Fill out the enquiry form and we guide you through the rest. We simplify the admission process and assist with financial aid if you are eligible.',
  },
  {
    title: 'We connect',
    body: 'After you submit your application, an admissions representative contacts you and helps you complete the process.',
  },
  {
    title: 'You get ready',
    body: 'Once your application is complete and you have spoken to an admissions representative, you are ready to create your schedule.',
  },
]

// Institute directory, as published on amaltasmedicalcollege.in/contact
// (Oct 2026). `contacts` are the named contact persons for each institute.
export const contactDirectory = [
  {
    institute: 'Amaltas Institute of Medical Sciences',
    image: '/images/institutes/medical-sciences.webp',
    head: 'Dean — Dr. (Prof.) Abhilash Kumar Pithawa',
    detail: 'MS, FAIS, FMAS, FIAGES',
    phones: ['07272-482590'],
    emails: ['deanmed@amaltasgroup.co.in'],
    contacts: [{ name: 'Mr. Sunil Soni', phones: ['9893953831', '8085952768'] }],
  },
  {
    institute: 'Amaltas Hospital',
    image: '/images/institutes/hospital.webp',
    head: 'Medical Superintendent — Dr. Mahavir Khandelwal',
    phones: ['07272-426505', '+91 98260-60562'],
    emails: ['medical@amaltasgroup.co.in'],
    contacts: [{ name: '24×7 Helpline', phones: ['9752467451', '9752447834'] }],
  },
  {
    institute: 'Amaltas Institute of Nursing Sciences',
    image: '/images/institutes/nursing.webp',
    head: 'Principal',
    phones: ['+91 7880154601', '+91 7880154602'],
    emails: ['nursingprincipal@amaltasgroup.co.in', 'nursing@amaltasgroup.co.in'],
    contacts: [],
  },
  {
    institute: 'Amaltas Institute of Homoeopathy',
    image: '/images/institutes/homoeopathy.webp',
    head: 'Principal & Medical Superintendent — Dr. Yogendra Bhadoriya',
    phones: ['7880154606'],
    emails: ['homoeopathy@amaltasgroup.co.in'],
    contacts: [{ name: 'Dr. Abhijeet Tayde, Head — H.R.', phones: ['9630098978'] }],
  },
  {
    institute: 'Amaltas Institute of Paramedical Sciences',
    image: '/images/institutes/paramedical.webp',
    head: 'Dr. Jagat Rawat',
    phones: ['+91 7880154603', '7880154604'],
    emails: ['paramedical@amaltasgroup.co.in'],
    contacts: [{ name: 'Dr. Pooja', phones: ['6264182588'] }],
  },
  {
    institute: 'Amaltas Institute of Ayurveda',
    image: '/images/institutes/ayurveda.webp',
    head: 'Principal — Dr. Anita Ghodke',
    phones: ['+91 7880154605'],
    emails: ['ayurveda@amaltasgroup.co.in'],
    contacts: [{ name: 'Dr. Abhijeet Tayde, Head — H.R.', phones: ['9630098978'] }],
  },
  {
    institute: 'Amaltas Institute of Pharmacy',
    image: '/images/institutes/pharmacy.webp',
    head: 'Principal — Dr. Neelam Khan',
    phones: ['+91 7880154607'],
    emails: ['amaltaspharmacy@gmail.com'],
    contacts: [],
  },
]

export const admissionsGuidance = [
  { name: 'Mr. Sunil Soni', phone: '9893953831' },
  { name: 'Mr. Bharat Bharti', phone: '9893277382' },
]
