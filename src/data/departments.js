/**
 * Departments, in the college's three teaching groups: pre-clinical,
 * para-clinical and clinical. Order within each group follows the college's
 * own list. Entries migrated from amaltasmedicalcollege.in keep their original
 * copy; the para-clinical group and the newer clinical entries are drawn from
 * the college's "List of Departments with available facilities" (2026) and the
 * hospital figures in pages.js / bedDistribution.js.
 */
export const clinicalDepartments = [
  {
    id: 'general-medicine',
    name: 'General Medicine',
    summary: 'Indoor and outdoor care with a well equipped medical ICU.',
    blocks: [
      {
        type: 'text',
        body: 'The Department of Medicine provides indoor and outdoor patients with advanced levels of treatment covering routine as well as emergency procedures. Facilities including a well equipped medical ICU are available.',
      },
      {
        type: 'list',
        title: 'Speciality clinics',
        items: ['Endocrinology', 'Urology', 'Cardiology', 'Renal and Hypertension clinic'],
      },
    ],
  },
  {
    id: 'general-surgery',
    name: 'General Surgery',
    summary: '240 beds and four major operation theatres, covering general, laparoscopic and allied surgical specialities.',
    blocks: [
      {
        type: 'list',
        title: 'Services provided',
        items: [
          'General Surgery',
          'Laparoscopic Surgery',
          'Paediatric Surgery',
          'Plastic Surgery',
          'Gastro-intestinal Surgery',
          'Onco-surgery',
        ],
      },
      {
        type: 'list',
        title: 'Clinical facilities',
        items: [
          'Inpatient beds: 240 (male 150, female 90)',
          'Major operation theatres: 4',
          'Minor operation theatre attached to the OPD',
          'Separate male and female dressing rooms',
        ],
      },
    ],
  },
  {
    id: 'obstetrics-gynaecology',
    name: 'Obstetrics & Gynaecology',
    summary: 'Maternity and gynaecological care across 150 beds, three operation theatres and dedicated speciality clinics.',
    blocks: [
      {
        type: 'list',
        title: 'Speciality clinics',
        items: [
          'Antenatal clinic',
          'High-risk pregnancy clinic',
          'Postnatal clinic',
          'Cancer screening clinic',
          'Infertility clinic',
          'Family planning clinic',
        ],
      },
      {
        type: 'list',
        title: 'Services provided',
        items: [
          'High-risk pregnancy management',
          '24 × 7 delivery services',
          'Ultrasonography',
          'Endoscopy',
          'Cancer screening',
          'IVF (in vitro fertilisation) centre',
        ],
      },
      {
        type: 'list',
        title: 'Clinical facilities',
        items: [
          'Inpatient beds: 150 (obstetrics 90, gynaecology 60)',
          'Obstetric ICU: 20 beds',
          'Operation theatres: 3',
          'OPD rooms: 13',
          'Feeding room and dressing / examination room',
        ],
      },
      {
        type: 'list',
        title: 'Major equipment',
        items: [
          'CTG machines',
          'Ultrasound machines',
          'Colposcope',
          'Laparoscope and hysteroscope',
          'Multiparameter monitors and infusion pumps',
        ],
      },
    ],
  },
  {
    id: 'paediatrics',
    name: 'Paediatrics',
    summary: 'NICU, labour room support, neonatal resuscitation and routine care.',
    blocks: [
      { type: 'list', title: 'Facilities', items: ['NICU facilities', 'Labour room facilities', 'Neonatal resuscitation and routine care'] },
      { type: 'list', title: 'Inpatient services', items: ['Work up of developmental delay and growth arrest, with treatment facilities'] },
      {
        type: 'list',
        title: 'OPD services',
        items: [
          'Growth assessment and monitoring',
          'Developmental assessment and monitoring',
          'General paediatric problem care (bed wetting, temper tantrum)',
          'Immunisation',
        ],
      },
      { type: 'list', title: 'Emergency facilities', items: ['Nebulisation facilities', 'Dehydration management'] },
    ],
  },
  {
    id: 'orthopaedics',
    name: 'Orthopaedics',
    summary: 'Joint replacement, trauma, arthroscopy and spine surgery, with physiotherapy and rehabilitation.',
    blocks: [
      {
        type: 'list',
        title: 'Services provided',
        items: [
          'Joint replacement surgery',
          'Trauma management',
          'Arthroscopy and spine surgery',
          'Physiotherapy and rehabilitation',
          'DEXA scan, EMG and NCV',
        ],
      },
      {
        type: 'list',
        title: 'Clinical facilities',
        items: [
          'Inpatient beds: 120 (male 90, female 30)',
          'Major operation theatres: 3',
          'Minor operation theatre attached to the OPD',
          'OPD rooms: 6',
          'Plaster rooms and plaster cutting room',
        ],
      },
      {
        type: 'list',
        title: 'Major equipment',
        items: [
          'Image intensifier',
          'Arthroscopy set',
          'Hip and knee arthroplasty sets',
          'Spine surgery set',
          'External and Ilizarov fixator sets',
          'Fracture fixation sets and power drill',
        ],
      },
    ],
  },
  {
    id: 'ophthalmology',
    name: 'Ophthalmology',
    summary: 'Cataract, pterygium and anterior segment surgery, supported by advanced eye diagnostics.',
    blocks: [
      {
        type: 'list',
        title: 'Services provided',
        items: [
          'Cataract surgery (SICS and phacoemulsification)',
          'Pterygium surgery',
          'Anterior segment surgery',
          'Cornea transplant',
        ],
      },
      {
        type: 'list',
        title: 'Diagnostic facilities',
        items: [
          'Optical coherence tomography (OCT)',
          'Visual field analysis (perimetry)',
          'Corneal topography',
          'Fundus photography and fluorescein angiography (FFA)',
          'Electroretinography (ERG)',
          'A-scan, B-scan and optical biometry',
          'Slit-lamp examination',
        ],
      },
      {
        type: 'list',
        title: 'Clinical facilities',
        items: [
          'Inpatient beds: 60 (male 30, female 30)',
          'Major operation theatre and a dedicated minor OT',
          'Refraction rooms, dark room and dressing rooms',
          'Wet laboratory',
          'Optical dispensary',
        ],
      },
      {
        type: 'list',
        title: 'Departmental library cum seminar room',
        items: [
          'Books: 72',
        ],
      },
    ],
  },
  {
    id: 'ent',
    name: 'Otorhinolaryngology (ENT)',
    summary: 'Ear, nose and throat care with full audiometry, speech therapy and cochlear implant services.',
    blocks: [
      {
        type: 'list',
        title: 'Audiometry',
        items: [
          'Pure tone and impedance audiometry',
          'BERA (brainstem evoked response audiometry)',
          'Otoacoustic emissions (OAE)',
          'Neonatal hearing screening',
          'Cochlear implant mapping and neural response telemetry',
        ],
      },
      {
        type: 'list',
        title: 'Speech therapy',
        items: [
          'Speech and language therapy',
          'Auditory-verbal therapy (AVT)',
          'Voice, fluency and articulation therapy',
          'Oral motor therapy',
          'Augmentative and alternative communication (AAC)',
        ],
      },
      {
        type: 'list',
        title: 'Clinical and training facilities',
        items: [
          'Inpatient beds: 60 (male 30, female 30)',
          'Major operation theatre',
          'Minor operation theatre attached to the OPD',
          'Temporal bone dissection laboratory',
          'Endoscopic sinus surgery (FESS) laboratory',
        ],
      },
      {
        type: 'list',
        title: 'Departmental library cum seminar room',
        items: [
          'Books: 107, plus 43 donated',
        ],
      },
    ],
  },
  {
    id: 'skin-vd',
    name: 'Dermatology, Venereology & Leprosy (DVL)',
    summary: 'Special clinics, biopsy-led investigation and a full range of procedures.',
    blocks: [
      {
        type: 'text',
        body: 'The Skin and Venereal Disease Department is committed to serving outpatients and inpatients suffering from skin and V.D. disorders.',
      },
      { type: 'list', title: 'Special clinics', items: ['STD clinic', 'Vitiligo clinic', 'Counselling for STD patients'] },
      {
        type: 'list',
        title: 'Investigative facilities',
        items: ['Skin biopsy', 'FBS / PPBS', 'CBS', 'LFT / RFT', 'Urine routine / culture', 'Gram staining', 'Giemsa staining'],
      },
      {
        type: 'list',
        title: 'Treatment facilities',
        items: [
          'Vitiligo surgery',
          'Mole excision',
          'Milia extraction',
          'Molluscum contagiosum extraction',
          'Nail avulsion — complete, partial',
          'Skin biopsy',
          'Chemical peeling',
          'TCD & Podophyllin application for venereal wart',
          'Intra-lesional steroid injection',
        ],
      },
    ],
  },
  {
    id: 'psychiatry',
    name: 'Psychiatry',
    summary: 'Comprehensive mental health services for adult and child patients.',
    blocks: [
      {
        type: 'text',
        body: 'The Department of Psychiatry aims to provide comprehensive mental health facilities to adult and child patients. Outpatient services cover both diagnostic and therapeutic care.',
      },
      {
        type: 'list',
        title: 'Inpatient services',
        items: [
          'Separate wards for males and females',
          'Consultation to both outpatients and inpatients from other departments',
        ],
      },
    ],
  },
  {
    id: 'respiratory-medicine',
    name: 'Respiratory Medicine (Pulmonary Medicine)',
    summary: 'Bronchoscopy, pulmonary rehabilitation, respiratory intensive care and treatment for drug-resistant tuberculosis.',
    blocks: [
      {
        type: 'list',
        title: 'Speciality clinics',
        items: [
          'Pulmonary rehabilitation',
          'Asthma / COPD',
          'Bronchoscopy / interventional',
        ],
      },
      {
        type: 'list',
        title: 'Services provided',
        items: [
          'Bronchoscopy and thoracoscopy',
          'Thoracocentesis and intercostal drainage',
          'Lung function testing (PFT and DLCO)',
          'Blood gas analysis',
          'Ultrasound-guided biopsy and FNAC',
          'Aerosol therapy',
          'Treatment for MDR tuberculosis (DR-TB centre)',
        ],
      },
      {
        type: 'list',
        title: 'Clinical facilities',
        items: [
          'Inpatient beds: 60 (male 30, female 30)',
          'Respiratory ICU: 10 beds',
          'OPD rooms: 6',
        ],
      },
    ],
  },
  {
    id: 'anesthesiology',
    name: 'Anaesthesiology',
    summary: 'Eighteen major and five minor operation theatres with full ICU back-up.',
    blocks: [
      {
        type: 'text',
        body: 'Amaltas Institute of Medical Sciences and Hospital and Research Center has well equipped 18 major operation theatres (including modular theatres with central laminar flow) and 05 minor operation theatres having all the facilities with well equipped ICU back up. Operation theatres are equipped with anaesthesia machines, monitors, central gas and oxygen supply, suction machine, infusion pump, defibrillators and C-Arm. A dedicated team of anaesthesiologists provides services for routine and emergency operations.',
      },
      {
        type: 'table',
        head: ['Sl. no.', 'Services available'],
        rows: [
          ['1', 'General Anaesthesia'],
          ['2', 'Regional Anaesthesia'],
          ['3', 'Local Anaesthesia'],
          ['4', 'Monitored Anaesthesia care'],
          ['5', 'Pre Anaesthesia checkup'],
          ['6', 'Operation theatre management'],
          ['7', 'Pain clinic'],
          ['8', 'ICU management'],
          ['9', 'Peripheral Anaesthesia services'],
          ['10', 'CPCR services'],
        ],
      },
    ],
  },
  {
    id: 'radiodiagnosis',
    name: 'Radiodiagnosis',
    summary: 'MRI, CT, digital X-ray, colour Doppler, mammography and DSA under one department.',
    blocks: [
      {
        type: 'list',
        title: 'Imaging equipment',
        items: [
          '1.5 Tesla MRI',
          '16-slice CT scan',
          'X-ray: six static machines (up to 800 mA), six portable machines and two digital systems',
          'Ultrasound: three grey-scale and three colour Doppler units',
          'Mammography',
          'Digital subtraction angiography (DSA)',
        ],
      },
      {
        type: 'list',
        title: 'Teaching facilities',
        items: [
          'Demonstration rooms with multimedia projectors',
          'Research laboratory for faculty and students',
        ],
      },
    ],
  },
  {
    id: 'emergency-medicine',
    name: 'Emergency Medicine',
    summary: 'Round-the-clock emergency care with 80 beds, triage, emergency theatres and critical-care support.',
    blocks: [
      {
        type: 'list',
        title: 'Emergency services',
        items: [
          '24 × 7 emergency services with a triage system',
          'Emergency operation theatres (major and minor)',
          'ICU and ventilator support',
          'Emergency services for obstetric patients',
          'Neurosurgical services in the hospital',
          'Ambulance services (BLS and ACLS)',
          'Medico-legal services',
        ],
      },
      {
        type: 'list',
        title: 'Clinical areas',
        items: [
          'Emergency wards: 80 beds',
          'ICU / HDU: 12 beds',
          'Triage area and procedure room',
        ],
      },
      {
        type: 'list',
        title: 'Major equipment',
        items: [
          'Ventilators, including transport ventilators',
          'Defibrillators and multipara monitors',
          'Portable X-ray',
          'Ultrasound with colour Doppler',
          'ABG and ECG machines',
          'Rigid and flexible bronchoscopes',
          'Fully equipped disaster trolleys',
        ],
      },
    ],
  },
  {
    id: 'dentistry',
    name: 'Dentistry',
    summary: 'Dental outpatient care at Amaltas Hospital.',
    blocks: [
      { type: 'text', body: 'The Department of Dentistry sees patients at the Dental OPD in Amaltas Hospital.' },
    ],
  },
]

// Hospital-wide services that support the clinical departments. Shown on the
// clinical page under their own heading; detail pages share its URL prefix.
export const hospitalServices = [
  {
    id: 'diagnostics',
    name: 'Diagnostic Facilities',
    summary: 'Modern radiology plus a round-the-clock central laboratory.',
    blocks: [
      { type: 'text', body: 'Radiology offers modern X-ray and sonography facilities. Central lab services run round the clock.' },
      {
        type: 'list',
        title: 'Central laboratory services',
        items: [
          'Haematology',
          'Biochemistry',
          'Clinical Pathology',
          'Parasitology',
          'Serology',
          'Microbiology',
          'Cytology',
          'Histology',
          'Immunology',
          'Bacteriology',
        ],
      },
    ],
  },
  {
    id: 'blood-bank',
    name: 'Blood Bank & Pharmacy',
    summary: 'Licensed blood bank and in-house pharmacy providing free medicine and vaccination.',
    blocks: [
      { type: 'text', body: 'A fully equipped blood bank is available under licence no. 28c/3/2016.' },
      { type: 'text', body: 'In-house pharmacy services provide free medicine and vaccination.' },
    ],
  },
  {
    id: 'physiotherapy',
    name: 'Physiotherapy',
    summary: 'Under the aegis of the Department of Orthopaedics — seven days a week.',
    blocks: [
      {
        type: 'list',
        title: 'Facilities and modalities available',
        items: ['SWD', 'I.F.T.', 'TENS', 'Ultrasound', 'Traction', 'C.P.M.', 'Post-operative care facility'],
      },
      {
        type: 'list',
        title: 'Special features',
        items: [
          'Both male and female physiotherapists available',
          'Service given 9:00 am to 4:00 pm',
          'Sunday 9:00 am to 4:00 pm — physiotherapy given to both I.P.D. and O.P.D. patients',
          'Manual therapy, electrotherapy and mechanical therapy available',
        ],
      },
    ],
  },
  {
    id: 'central-sterilization',
    name: 'Central Sterilization',
    summary: 'Two-shift sterile processing with separate receiving and distribution points.',
    blocks: [
      { type: 'text', body: 'Timing: 08:00 am to 10:00 pm in 2 shifts.' },
      {
        type: 'list',
        title: 'Equipment',
        items: ['Horizontal autoclaves: 01', 'Vertical autoclaves: 02', 'ETO sterilizers: 02'],
      },
      { type: 'text', body: 'Separate receiving and distribution points are available.' },
    ],
  },
  {
    id: 'schemes',
    name: 'Public Health Schemes',
    summary: 'National and state health schemes run through the hospital.',
    blocks: [
      {
        type: 'list',
        title: 'Schemes being run by the hospital',
        items: [
          'Janani Sahayogi Yojana — safe delivery, iron and calcium tablet distribution, contraceptive pills and devices',
          'M.T.P.',
          'Sputum collection available',
          'National immunisation scheme',
        ],
      },
      {
        type: 'table',
        head: ['Scheme', 'Status'],
        rows: [
          ['I.C.T.C.', 'Approval awaited'],
          ["DOT's centre", 'Approval awaited'],
          ['DBCS', 'District blindness control society approval awaited'],
          ['Santusti Yojana (TT/VT)', 'Agreement awaited from JSK'],
        ],
      },
      {
        type: 'list',
        title: 'Other facilities',
        items: [
          'Central laundry: in-house, mechanised',
          'Biomedical waste management: outsourced under contract',
        ],
      },
    ],
  },
]

// Verbatim structure of amaltasmedicalcollege.in/pre-clinical-departments.
// Shared infrastructure (lecture theatres) is exposed separately since it
// isn't specific to any one department.
export const lectureTheatres = {
  name: 'Lecture Theatres',
  blocks: [
    {
      type: 'text',
      body: 'Two air-conditioned lecture theatres are available — one in the basement and one on the ground floor (495 sq. m. each).',
    },
    {
      type: 'list',
      title: 'Facilities',
      items: ['Gallery-type seating', 'Seating capacity — 180 students each', 'Audiovisual aids — LCD projector, speakers, green board'],
    },
  ],
}

export const preClinicalDepartments = [
  {
    id: 'anatomy',
    name: 'Anatomy',
    summary: 'A dissection hall, histology lab and museum, alongside dedicated demonstration rooms, a research lab and departmental library.',
    stats: [
      { value: 150, suffix: '', label: 'Dissection hall capacity' },
      { value: 8, suffix: '', label: 'Cadavers preserved' },
      { value: 117, suffix: '', label: 'Wet specimens in the museum' },
      { value: 90, suffix: '', label: 'Histology microscopes, 1:1 ratio' },
    ],
    blocks: [
      {
        type: 'list',
        title: 'Demonstration rooms',
        items: [
          'Number: 2',
          'Size: 64.4 sq. m. each',
          'Capacity: 75 students each',
          'Audio-visual aids: overhead projector, 75 flip chairs, green board, view box, OHP, 10 gross anatomy posters',
        ],
      },
      {
        type: 'list',
        title: 'Dissection hall',
        items: [
          'Size: 4,900 sq. ft., capacity 150 students',
          'Tables: 20 big, 5 small',
          'Wash basins: 21',
          'Lockers for students: 150',
          'Light and exhaust arrangements: adequate',
          'Special instruments: electric saw, band saw',
          'Extra learning aids: view box, LCD projector, display board, charts, green board, loose bone sets',
        ],
      },
      {
        type: 'list',
        title: 'Cadaver preservation',
        items: [
          'Embalming room: 71.61 sq. m., attached to the dissection hall',
          'Storage tanks: 3, totalling 18.63 sq. m.',
          'Cold room / cooling cabinets: 27.95 sq. m., capacity 8 bodies',
          'Cadavers available: 8',
          'Students allotted per cadaver: 15',
        ],
      },
      {
        type: 'list',
        title: 'Histology laboratory',
        items: [
          'Size: 3,358 sq. ft., capacity 90 students',
          'Slide storage: 6 cabinets (1,000 slides each)',
          'Microscopes: 90 (1/3, 1/6 & 1/12 objectives), 2 binocular, 1 projection, 5 demonstration',
          'Student-to-microscope ratio: 1:1',
          'Preparation room: 19.15 sq. m.',
          'Teaching aids: 27 histology charts, photo frames of microscopic slides, 1 LCD projector, 1 display board',
        ],
      },
      {
        type: 'list',
        title: 'Museum',
        items: [
          'Size: 3,172 sq. ft.',
          'Wet specimens: 117 total — limbs 28, thorax 16, abdomen & pelvis 42, head & neck 4, brain 17, embryology 10',
          'Coverage: gross anatomy, embryology, osteology, radiological anatomy, foetal anatomy',
          'Catalogues available to students: 6',
          'Viewing boxes: 1 hexagonal, 1 rectangular, plus a separate radiology section',
          'Other exhibits: 7 articulated skeletons, 21 radiology posters, 26 embryology posters, 76 embryology photo frames, 34 models, 35 loose bone sets',
          'Radiological & specialised imaging exhibits: 103 (plain X-rays, CT scans, MRI scans)',
          'Seating: 35 students',
        ],
      },
      {
        type: 'list',
        title: 'Research lab & departmental library',
        items: [
          'Research lab: 620 sq. ft.',
          'Departmental library cum seminar room: 31.30 sq. m., seats 12, 92 books',
        ],
      },
    ],
  },
  {
    id: 'physiology',
    name: 'Physiology',
    summary: 'Clinical, haematology, amphibian and mammalian laboratories supporting hands-on physiology training.',
    stats: [
      { value: 4, suffix: '', label: 'Dedicated practical laboratories' },
      { value: 90, suffix: '', label: 'Haematology lab capacity' },
      { value: 90, suffix: '', label: 'Microscopes, 1:1 student ratio' },
      { value: 170, suffix: '', label: 'Demonstration room seats, 2 rooms' },
    ],
    blocks: [
      {
        type: 'list',
        title: 'Demonstration rooms',
        items: [
          'Number: 2',
          'Size: 625 sq. ft. each',
          'Capacity: 85 students each',
          'Audio-visual aids: overhead projector, 85 flip chairs, green board, OHP, 36 posters',
        ],
      },
      {
        type: 'list',
        title: 'Clinical laboratory',
        items: [
          'Size: 1,900 sq. ft., capacity 90 students',
          'Preparation room: 150 sq. ft., attached to the lab',
          'Tables: 10 examination, 5 small',
          'Clinical equipment: available',
          'Wash basins: 3',
          'Learning aids: 31 clinical posters, 1 green board',
        ],
      },
      {
        type: 'list',
        title: 'Haematology laboratory',
        items: [
          'Size: 3,935 sq. ft., capacity 90 students',
          'Preparation rooms: 2, 149 sq. ft. each',
          'Microscopes: 90 (2 binocular), 1:1 student ratio',
          'Wash basins: 29',
          'Teaching aids: haematology slides, 26 charts, 1 green board',
        ],
      },
      {
        type: 'list',
        title: 'Amphibian laboratory',
        items: [
          'Size: 2,600 sq. ft., capacity 90 students',
          'Preparation room and store attached — roughly 146 and 142 sq. ft.',
          "Tables: 10, each with a kymograph and Dale's organ bath wired for electric supply",
          'Teaching aids: 20 amphibian graphs, 2 posters, 1 green board',
        ],
      },
      {
        type: 'list',
        title: 'Mammalian laboratory',
        items: [
          'Size: 1,300 sq. ft., capacity 90 students',
          'Preparation room: 150 sq. ft., attached to the lab',
          'Wash basins: 3',
          'Learning aids: 7 posters, 11 graphs, 1 green board',
        ],
      },
    ],
  },
  {
    id: 'biochemistry',
    name: 'Biochemistry',
    summary: 'Undergraduate and research laboratories equipped for practical biochemistry and molecular biology training.',
    stats: [
      { value: 100, suffix: '', label: 'Undergraduate lab capacity' },
      { value: 27, suffix: '', label: 'Reagent racks' },
      { value: 54, suffix: '', label: 'Gas burners' },
      { value: 93, suffix: '', label: 'Books in the departmental library' },
    ],
    blocks: [
      {
        type: 'list',
        title: 'Demonstration rooms',
        items: [
          'Number: 2',
          'Size: 65.0 sq. m. (room 1), 60.859 sq. m. (room 2)',
          'Capacity: 85 students each',
          'Audio-visual aids: overhead projector, OHP, charts, 85 flip chairs, 1 green board',
        ],
      },
      {
        type: 'list',
        title: 'Undergraduate practical laboratory',
        items: [
          'Size: 311.9 sq. m., capacity 100 students',
          'Reagent racks: 27, each seating 4 students',
          'Stools: 100, small tables: 4',
          'Wash basins: 26',
          'Gas burners: 54',
          'Light, exhaust, instruments and glassware: adequate',
        ],
      },
      {
        type: 'list',
        title: 'Research laboratory',
        items: [
          'Size: 59.9 sq. m.',
          'Washing, light and exhaust: available and adequate',
          'Special instruments: electrophoresis chamber, chromatography chamber, fume hood, pH meter, spectrophotometer, flame photometer, UV lamp',
          'Refrigerator and glassware: available',
        ],
      },
      {
        type: 'list',
        title: 'Museum',
        items: ['Size: 32.9 sq. m.', 'Models and charts covering biochemistry and molecular biology'],
      },
      {
        type: 'list',
        title: 'Departmental library cum seminar room',
        items: ['Size: 27.5 sq. m.', 'Seating: 20', 'Books: 93'],
      },
    ],
  },
]

export const paraClinicalDepartments = [
  {
    id: 'pathology',
    name: 'Pathology',
    summary: 'Haematology, histopathology and cytopathology laboratories, a central pathology laboratory and a teaching museum of mounted specimens.',
    stats: [
      { value: 500, suffix: '', label: 'Mounted specimens in the museum' },
      { value: 125, suffix: '', label: 'Histopathology lab seats' },
      { value: 71, suffix: '', label: 'Microscopes' },
      { value: 111, suffix: '', label: 'Books in the departmental library' },
    ],
    blocks: [
      {
        type: 'list',
        title: 'Laboratories',
        items: [
          'Haematology section',
          'Central pathology laboratory',
          'Morbid anatomy, histopathology and cytopathology laboratory — seats 125, with 71 microscopes',
          'Research laboratory',
        ],
      },
      {
        type: 'list',
        title: 'Museum',
        items: [
          'Seating: 85 students',
          'Specimens: 500 mounted, 150 unmounted',
          'Descriptive frames: 60',
          'Models: 21, charts: 19',
          'Catalogues available to students: 20',
        ],
      },
      {
        type: 'list',
        title: 'Demonstration rooms',
        items: [
          'Audio-visual teaching aids with multimedia, overhead and slide projectors',
          'Television and digital teaching support',
          'Models, charts and audiovisual learning materials',
        ],
      },
      {
        type: 'list',
        title: 'Departmental library cum seminar room',
        items: [
          'Books: 111',
        ],
      },
    ],
  },
  {
    id: 'microbiology',
    name: 'Microbiology',
    summary: 'Eight specialised laboratories, from bacteriology to a molecular laboratory with real-time PCR.',
    stats: [
      { value: 8, suffix: '', label: 'Specialised laboratories' },
      { value: 119, suffix: '', label: 'Books in the departmental library' },
    ],
    blocks: [
      {
        type: 'list',
        title: 'Laboratories',
        items: [
          'Bacteriology',
          'Serology / Immunology',
          'Virology',
          'Mycology',
          'Parasitology',
          'Mycobacteriology',
          'Molecular laboratory',
          'Research laboratory',
        ],
      },
      {
        type: 'list',
        title: 'Molecular testing laboratory',
        items: [
          'Real-time PCR system',
          'Biosafety cabinets',
          'Deep freezers at −20°C, −30°C and −80°C',
          'Laminar air flow, microcentrifuges and micropipettes',
        ],
      },
      {
        type: 'list',
        title: 'Practical laboratory equipment',
        items: [
          'Incubators, hot air oven and autoclave',
          'Laminar air flow and UV lamp',
          'Microscopes and centrifuge',
          'Rectangular water bath and refrigerator',
        ],
      },
      {
        type: 'list',
        title: 'Demonstration rooms',
        items: [
          'Audio-visual teaching aids with multimedia, overhead and slide projectors',
          'Models, charts and audiovisual learning materials',
        ],
      },
      {
        type: 'list',
        title: 'Departmental library cum seminar room',
        items: [
          'Books: 119',
        ],
      },
    ],
  },
  {
    id: 'pharmacology',
    name: 'Pharmacology',
    summary: 'Experimental and clinical pharmacology laboratories, with animal experiments taught through computer-assisted learning.',
    stats: [
      { value: 245, suffix: ' m²', label: 'Experimental laboratory' },
      { value: 20, suffix: '', label: 'Organ baths' },
      { value: 18, suffix: '', label: 'Kymographs' },
      { value: 115, suffix: '', label: 'Books in the departmental library' },
    ],
    blocks: [
      {
        type: 'list',
        title: 'Laboratories',
        items: [
          'Experimental laboratory: 245 sq. m.',
          'Amphibian and mammalian laboratories with preparation rooms',
          'Clinical pharmacology laboratory with examination tables',
          'Research laboratory',
        ],
      },
      {
        type: 'list',
        title: 'Experimental laboratory equipment',
        items: [
          'Kymographs: 18',
          'Organ baths with assembly: 20',
          'Charts: 11',
        ],
      },
      {
        type: 'list',
        title: 'Teaching approach',
        items: [
          'Animal experiments are demonstrated through computer-assisted learning, charts, models, photographs and videos, in line with ethical guidelines',
          'Demonstration rooms with audio-visual teaching aids',
        ],
      },
      {
        type: 'list',
        title: 'Departmental library cum seminar room',
        items: [
          'Books: 115',
        ],
      },
    ],
  },
  {
    id: 'forensic-medicine',
    name: 'Forensic Medicine & Toxicology',
    summary: 'Medico-legal teaching through four demonstration rooms, a 225 sq. m. museum and a toxicology laboratory.',
    stats: [
      { value: 4, suffix: '', label: 'Demonstration rooms' },
      { value: 85, suffix: '', label: 'Students per demonstration room' },
      { value: 225, suffix: ' m²', label: 'Departmental museum' },
    ],
    blocks: [
      {
        type: 'list',
        title: 'Demonstration rooms',
        items: [
          'Number: 4',
          'Size: 90 sq. m. each',
          'Capacity: 85 students each',
          'Overhead and slide projectors, television, video and multimedia teaching aids',
        ],
      },
      {
        type: 'list',
        title: 'Museum',
        items: [
          'Size: 225 sq. m., seats 85 students',
          'Medico-legal specimens, slides and preserved specimens',
          'Charts, models and wax models',
          'Prototype firearms',
          'Toxicology samples and photographs',
          'Catalogues available to students: 20',
        ],
      },
      {
        type: 'list',
        title: 'Practical laboratory',
        items: [
          'Forensic histopathology',
          'Serology',
          'Anthropology',
          'Toxicology analysis',
        ],
      },
      {
        type: 'list',
        title: 'Practical training',
        items: [
          'Exposure to real medico-legal cases through autopsy and case discussions',
          'Demonstration-based learning in small groups',
          'Museum-based self-directed learning',
        ],
      },
      {
        type: 'list',
        title: 'Research laboratory & departmental library',
        items: [
          'Research laboratory for forensic science and toxicology',
          'Library cum seminar room with 80–100 books',
        ],
      },
    ],
  },
  {
    id: 'community-medicine',
    name: 'Community Medicine',
    summary: 'Public-health teaching that reaches beyond campus, with 27 villages and urban blocks in the family adoption programme.',
    stats: [
      { value: 27, suffix: '', label: 'Villages and urban blocks adopted' },
      { value: 4860, suffix: '', label: 'Families adopted (approx.)' },
      { value: 51, suffix: '', label: 'Three-dimensional models in the museum' },
      { value: 50, suffix: '', label: 'Practical laboratory seats' },
    ],
    blocks: [
      {
        type: 'list',
        title: 'Village and family adoption',
        items: [
          'Villages and urban blocks adopted: 27',
          'Families adopted: about 4,860',
          'Visits: 3–4 a year to each village',
        ],
      },
      {
        type: 'list',
        title: 'Community outreach',
        items: [
          'Family health surveys and maintenance of records',
          'Immunisation drives and maternal and child health services',
          'Awareness sessions on sanitation, nutrition, non-communicable and communicable diseases',
          'Screening for anaemia, hypertension and diabetes',
          'Participation in national health programmes (NTEP, NVBDCP, IDSP, RCH)',
        ],
      },
      {
        type: 'list',
        title: 'Practical laboratory',
        items: [
          'Size: 150 sq. m., capacity 50 students',
          'Microscopes: 20',
        ],
      },
      {
        type: 'list',
        title: 'Museum',
        items: [
          'Size: 100 sq. m.',
          'Specimens: 43, charts: 63, three-dimensional models: 51',
          'Coverage: nutrition, environment, family planning, helminths and entomology',
        ],
      },
      {
        type: 'list',
        title: 'Demonstration rooms & departmental library',
        items: [
          'Demonstration rooms with LCD projectors and smart boards',
          'Library cum seminar room with textbooks and reference material',
        ],
      },
    ],
  },
]

export const departmentGroups = [
  { label: 'Pre-Clinical', path: '/pre-clinical-departments', departments: preClinicalDepartments },
  { label: 'Para-Clinical', path: '/para-clinical-departments', departments: paraClinicalDepartments },
  { label: 'Clinical', path: '/clinical-departments', departments: clinicalDepartments },
]
