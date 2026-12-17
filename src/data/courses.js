// Intake figures exactly as published on amaltasmedicalcollege.in/courses
export const coursesIntro = {
  title: 'Courses',
  lede: 'AIMS offers a variety of medical courses, including NEET-required programmes and direct admissions for medical courses without NEET, such as B.Sc. Nursing and Paramedical studies.',
  headline: '630+',
  headlineLabel: 'In undergraduate, postgraduate and paramedical courses',
  body: 'At AIMS, we offer a comprehensive and diverse range of courses across undergraduate, postgraduate and paramedical fields. Each programme is designed to develop skilled healthcare professionals, combining high-quality education with practical training to meet the dynamic needs of the healthcare industry. Our commitment to excellence in medical education is evident in our curriculum, state-of-the-art facilities and experienced faculty.',
}

export const sanctionedIntake = {
  caption: 'Sanctioned intake capacity — undergraduate and postgraduate',
  head: ['Course', 'Seats'],
  rows: [
    ['M.B.B.S.', '250 Seats'],
    ['MD / MS', '158 Seats'],
    ['Superspeciality — DM / MCh', '10 Seats'],
  ],
}

// The newest P.G. schedule on the live courses page (158 seats). Names are as
// published there, except "Dermaology", corrected to "Dermatology", and the
// MD/MS prefixes, which were swapped on ten rows.
export const pgCoursesLatest = {
  caption: 'P.G. Courses — 158 seats',
  head: ['#', 'Course', 'Seats'],
  rows: [
    ['1', 'MD-Anaesthesiology', '10 Seats'],
    ['2', 'MD-Anatomy', '04 Seats'],
    ['3', 'MD-Biochemistry', '04 Seats'],
    ['4', 'MD-Community Medicine / Social & Preventive Medicine', '04 Seats'],
    ['5', 'MD-Dermatology, Venereology and Leprosy / Dermatology', '10 Seats'],
    ['6', 'MD-Emergency Medicine', '06 Seats'],
    ['7', 'MD-Forensic Medicine and Toxicology / Forensic Medicine', '04 Seats'],
    ['8', 'MD-General Medicine', '13 Seats'],
    ['9', 'MD-Microbiology', '04 Seats'],
    ['10', 'MD-Paediatrics', '10 Seats'],
    ['11', 'MD-Pathology', '08 Seats'],
    ['12', 'MD-Pharmacology', '04 Seats'],
    ['13', 'MD-Physiology', '04 Seats'],
    ['14', 'MD-Psychiatry', '06 Seats'],
    ['15', 'MD-Radio-Diagnosis / Radiology', '13 Seats'],
    ['16', 'MD-Respiratory Medicine / Tuberculosis & Respiratory Diseases', '05 Seats'],
    ['17', 'MS-General Surgery', '11 Seats'],
    ['18', 'MS-Obstetrics and Gynaecology', '12 Seats'],
    ['19', 'MS-Ophthalmology', '09 Seats'],
    ['20', 'MS-Orthopaedics', '10 Seats'],
    ['21', 'MS-Otorhinolaryngology / ENT', '07 Seats'],
  ],
  total: ['', 'Total Seats', '158 Seats'],
}

// Earlier schedules (134 and 52 seats), superseded by pgCoursesLatest and no
// longer shown on the Courses page. Kept for reference.
export const pgCourses = {
  caption: 'P.G. Courses — 134 seats',
  head: ['#', 'Course', 'Seats'],
  rows: [
    ['1', 'MD-Anatomy', '04 Seats'],
    ['2', 'MD-Physiology', '04 Seats'],
    ['3', 'MD-Biochemistry', '04 Seats'],
    ['4', 'MD-Pharmacology', '04 Seats'],
    ['5', 'MD-Pathology', '08 Seats'],
    ['6', 'MD-Microbiology', '04 Seats'],
    ['7', 'MD-Forensic Medicine & Toxicology', '04 Seats'],
    ['8', 'MD-Community Medicine', '04 Seats'],
    ['9', 'MD-General Medicine', '09 Seats'],
    ['10', 'MD-Paediatrics', '10 Seats'],
    ['11', 'MS-General Surgery', '07 Seats'],
    ['12', 'MS-Orthopaedics', '08 Seats'],
    ['13', 'MS-Otorhinolaryngology', '07 Seats'],
    ['14', 'MS-Ophthalmology', '07 Seats'],
    ['15', 'MS-Obstetrics & Gynaecology', '08 Seats'],
    ['16', 'MD-Anaesthesiology', '10 Seats'],
    ['17', 'MD-Radio Diagnosis', '09 Seats'],
    ['18', 'MD-Respiratory Medicine', '05 Seats'],
    ['19', 'MD-Dermatology Venereology & Leprosy', '06 Seats'],
    ['20', 'MD-Psychiatry', '06 Seats'],
    ['21', 'MD-Emergency Medicine', '06 Seats'],
  ],
  total: ['', 'Total Seats', '134 Seats'],
}

export const pgCoursesSecondary = {
  caption: 'P.G. Courses — 52 seats',
  head: ['#', 'Course', 'Seats'],
  rows: [
    ['1', 'MD-Anaesthesiology', '06 Seats'],
    ['2', 'MS-General Surgery', '03 Seats'],
    ['3', 'MS-Ophthalmology', '03 Seats'],
    ['4', 'MD-Pathology', '04 Seats'],
    ['5', 'MS-OBGY', '04 Seats'],
    ['6', 'MS-Orthopaedics', '04 Seats'],
    ['7', 'MD-Radio Diagnosis', '05 Seats'],
    ['8', 'MS-ENT', '03 Seats'],
    ['9', 'MD-Psychiatry', '02 Seats'],
    ['10', 'MD-Skin & VD', '02 Seats'],
    ['11', 'MD-Respiratory Medicine', '02 Seats'],
    ['12', 'MD-General Medicine', '05 Seats'],
    ['13', 'MD-Paediatrics', '06 Seats'],
    ['14', 'MD-Emergency Medicine', '03 Seats'],
  ],
  total: ['', 'Total Seats', '52 Seats'],
}

export const superSpeciality = {
  caption: 'Super Speciality',
  head: ['Course', 'Seats'],
  rows: [
    ['DM-Cardiology', '03 Seats'],
    ['DM-Nephrology', '02 Seats'],
    ['M.Ch.-Neuro Surgery', '03 Seats'],
    ['M.Ch.-Urology', '02 Seats'],
  ],
}

// As listed on amaltasmedicalcollege.in/courses (updated Nov 2026).
export const permissionLetters = [
  { label: 'NMC UG Permission for AY 2026-27', href: '/documents/courses/NMC-UG-Permission-2026-27.pdf' },
  { label: 'Letter of Permission for UG', href: '/documents/LOP%20UG.pdf' },
  { label: 'Letter of Permission for PG — 01', href: '/documents/courses/LOP-PG-01.pdf' },
  { label: 'Letter of Permission for PG — 02', href: '/documents/courses/LOP-PG-02.pdf' },
  { label: 'Letter of Permission for PG — 03', href: '/documents/courses/LOP-PG-03.pdf' },
]

// Homepage "UG/PG Medical and Surgical Specialisation Courses" cards.
export const courseHighlightCards = [
  {
    id: 'mbbs',
    title: 'M.B.B.S.',
    subtitle: 'Bachelor of Medicine, Bachelor of Surgery',
    seats: '250 Seats',
    image: '/images/courses/lecture.jpg',
  },
  {
    id: 'md-ms',
    title: 'MD / MS',
    subtitle: 'Doctor of Medicine / Master of Surgery',
    seats: '158 Seats',
    image: '/images/courses/clinical-rounds.jpg',
  },
  {
    id: 'dm-mch',
    title: 'Superspeciality',
    subtitle: 'DM / MCh',
    seats: '10 Seats',
    image: '/images/courses/super-speciality-surgery.webp',
  },
]

