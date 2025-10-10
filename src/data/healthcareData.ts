export const services = [
  {
    id: 'mechanical-thrombectomy',
    name: 'Mechanical Thrombectomy',
    category: 'Neurovascular & Stroke',
    shortDescription: 'Endovascular clot retrieval for acute ischemic stroke (large‑vessel occlusion)',
    duration: '2-4 hours',
    price: 'On Request',
    benefits: [
      'Rapid restoration of brain blood flow',
      'Better functional outcomes when performed within time window',
      'Minimally invasive endovascular approach',
      'Hybrid neurosurgical/endovascular expertise'
    ],
    whoItsFor: [
      'Patients with large-vessel occlusion stroke',
      'Acute ischemic stroke within treatment window',
      'Confirmed clot on imaging studies'
    ],
    contraindications: [
      'Hemorrhagic stroke',
      'Beyond therapeutic time window',
      'Severe pre-existing disability'
    ],
    process: [
      { step: 1, title: 'ER Triage & Assessment', duration: '15-30 mins', description: 'Rapid neurological evaluation and imaging' },
      { step: 2, title: 'Imaging (CT/CTA)', duration: '10-15 mins', description: 'Confirm clot location and vessel status' },
      { step: 3, title: 'Cath-lab Thrombectomy', duration: '60-120 mins', description: 'Endovascular clot retrieval procedure' },
      { step: 4, title: 'Neuro ICU Monitoring', duration: '24-48 hours', description: 'Post-procedure neurological monitoring' },
      { step: 5, title: 'Rehabilitation Planning', duration: 'Ongoing', description: 'Physical therapy and recovery planning' }
    ],
    practitioner: 'Dr. Rajesh Reddy Sannareddy',
    availability: 'Emergency - 24/7'
  },
  {
    id: 'minimally-invasive-spine',
    name: 'Minimally Invasive Spine Surgery',
    category: 'Spine Care',
    shortDescription: 'Endoscopic/microscopic discectomy and stabilization procedures',
    duration: '2-4 hours',
    price: 'On Request',
    benefits: [
      'Smaller incisions and faster recovery',
      'Less postoperative pain',
      'Same/next-day mobilization',
      'Reduced risk of complications'
    ],
    whoItsFor: [
      'Cervical/lumbar disc herniation with radiculopathy',
      'Failed conservative treatment',
      'Confirmed neurological deficit'
    ],
    contraindications: [
      'Spinal instability requiring extensive fusion',
      'Severe spinal stenosis',
      'Active infection'
    ],
    process: [
      { step: 1, title: 'Pre-operative Assessment', duration: '1 hour', description: 'Imaging review and surgical planning' },
      { step: 2, title: 'Endoscopic/Microscopic Surgery', duration: '2-3 hours', description: 'Minimally invasive disc removal' },
      { step: 3, title: 'Recovery & Mobilization', duration: '2-4 hours', description: 'Same-day walking and discharge planning' },
      { step: 4, title: 'Follow-up Care', duration: '2-6 weeks', description: 'Physiotherapy and progress monitoring' }
    ],
    practitioner: 'Dr. Rajesh Reddy Sannareddy',
    availability: 'Scheduled'
  },
  {
    id: 'aneurysm-treatment',
    name: 'Brain Aneurysm Treatment',
    category: 'Neurovascular',
    shortDescription: 'Endovascular coiling and flow diversion for intracranial aneurysms',
    duration: '3-6 hours',
    price: 'On Request',
    benefits: [
      'Prevents potentially fatal rupture',
      'Minimally invasive endovascular approach',
      'Tailored treatment approach',
      'Reduced morbidity compared to open surgery'
    ],
    whoItsFor: [
      'Unruptured aneurysms at risk of bleeding',
      'Ruptured aneurysms requiring urgent treatment',
      'Complex aneurysms suitable for endovascular therapy'
    ],
    contraindications: [
      'Aneurysms not suitable for endovascular treatment',
      'Severe medical comorbidities',
      'Patient unable to tolerate procedure'
    ],
    process: [
      { step: 1, title: 'Diagnostic Angiography', duration: '1 hour', description: 'Detailed vessel imaging and planning' },
      { step: 2, title: 'Endovascular Treatment', duration: '2-4 hours', description: 'Coiling or flow diversion procedure' },
      { step: 3, title: 'ICU Monitoring', duration: '24-72 hours', description: 'Neurological and hemodynamic monitoring' },
      { step: 4, title: 'Recovery & Follow-up', duration: '3-6 months', description: 'Imaging follow-up and recovery assessment' }
    ],
    practitioner: 'Dr. Rajesh Reddy Sannareddy',
    availability: 'Emergency/Scheduled'
  },
  {
    id: 'brain-tumor-surgery',
    name: 'Brain Tumor Surgery',
    category: 'Neuro-oncology',
    shortDescription: 'Microsurgical resection of brain tumors with advanced techniques',
    duration: '4-8 hours',
    price: 'On Request',
    benefits: [
      'Maximum safe tumor removal',
      'Preservation of neurological function',
      'Improved quality of life',
      'Better treatment outcomes'
    ],
    whoItsFor: [
      'Primary brain tumors (gliomas, meningiomas)',
      'Metastatic brain lesions',
      'Benign tumors causing symptoms'
    ],
    contraindications: [
      'Tumors in critical brain areas with high risk',
      'Multiple small metastases',
      'Poor overall medical condition'
    ],
    process: [
      { step: 1, title: 'Comprehensive Assessment', duration: '2-3 hours', description: 'Detailed imaging and planning' },
      { step: 2, title: 'Microsurgical Resection', duration: '4-6 hours', description: 'Careful tumor removal with monitoring' },
      { step: 3, title: 'ICU Recovery', duration: '1-3 days', description: 'Post-operative neurological monitoring' },
      { step: 4, title: 'Rehabilitation', duration: '2-8 weeks', description: 'Recovery and adjuvant treatment planning' }
    ],
    practitioner: 'Dr. Rajesh Reddy Sannareddy',
    availability: 'Scheduled'
  },
  {
    id: 'dbs-surgery',
    name: 'Deep Brain Stimulation (DBS)',
    category: 'Functional Neurosurgery',
    shortDescription: 'Advanced treatment for movement disorders like Parkinson\'s disease',
    duration: '4-6 hours',
    price: 'On Request',
    benefits: [
      'Significant symptom improvement',
      'Reduced medication dependence',
      'Improved quality of life',
      'Adjustable treatment parameters'
    ],
    whoItsFor: [
      'Parkinson\'s disease with motor fluctuations',
      'Essential tremor not controlled by medication',
      'Dystonia affecting quality of life'
    ],
    contraindications: [
      'Cognitive impairment or dementia',
      'Unstable medical conditions',
      'Unable to cooperate with programming'
    ],
    process: [
      { step: 1, title: 'Candidacy Evaluation', duration: '2-3 visits', description: 'Comprehensive neurological assessment' },
      { step: 2, title: 'DBS Electrode Placement', duration: '4-5 hours', description: 'Stereotactic surgery with monitoring' },
      { step: 3, title: 'Device Programming', duration: '2-4 weeks', description: 'Optimization of stimulation parameters' },
      { step: 4, title: 'Long-term Follow-up', duration: 'Ongoing', description: 'Regular adjustments and monitoring' }
    ],
    practitioner: 'Dr. Rajesh Reddy Sannareddy',
    availability: 'Scheduled'
  },
  {
    id: 'stroke-prevention',
    name: 'Stroke Prevention Program',
    category: 'Preventive Care',
    shortDescription: 'Comprehensive stroke risk assessment and prevention strategies',
    duration: '1-2 hours',
    price: 'On Request',
    benefits: [
      'Reduced stroke risk',
      'Early detection of vascular disease',
      'Personalized prevention plan',
      'Peace of mind through screening'
    ],
    whoItsFor: [
      'High-risk patients (diabetes, hypertension)',
      'Family history of stroke',
      'Previous TIA or minor stroke'
    ],
    contraindications: [
      'Acute medical emergency',
      'Unable to follow prevention recommendations'
    ],
    process: [
      { step: 1, title: 'Risk Assessment', duration: '30 mins', description: 'Comprehensive medical history and examination' },
      { step: 2, title: 'Diagnostic Testing', duration: '30-60 mins', description: 'Carotid duplex, blood tests, ECG' },
      { step: 3, title: 'Treatment Planning', duration: '30 mins', description: 'Medication optimization and lifestyle counseling' },
      { step: 4, title: 'Follow-up Care', duration: '3-6 months', description: 'Regular monitoring and adjustments' }
    ],
    practitioner: 'Dr. Rajesh Reddy Sannareddy',
    availability: 'Scheduled'
  }
];

export const programs = [
  {
    id: 'spine-relief-pathway',
    name: '6-Week Spine Relief Pathway',
    duration: '6 weeks',
    sessions: 8,
    price: 'Package pricing on request',
    originalPrice: null,
    category: 'Spine Care',
    shortDescription: 'Comprehensive spine care program for chronic pain relief',
    includes: [
      'Initial specialist consultation',
      'MRI review and analysis',
      'Tailored physiotherapy sessions',
      'Pain management planning',
      'Surgical candidacy assessment',
      'Post-treatment tele-consultation'
    ],
    expectedOutcomes: [
      'Significant pain reduction',
      'Improved functional mobility',
      'Clear treatment roadmap',
      'Reduced dependence on medications'
    ],
    targetConditions: [
      'Chronic back pain',
      'Disc herniation',
      'Spinal stenosis',
      'Failed back surgery syndrome'
    ],
    successRate: 85,
    completionRate: 92,
    timeline: [
      { week: 1, title: 'Assessment & Diagnosis', activities: ['Comprehensive consultation', 'Imaging review', 'Treatment planning'] },
      { week: 2, title: 'Conservative Management', activities: ['Physiotherapy initiation', 'Pain management', 'Lifestyle modification'] },
      { week: 3, title: 'Progress Evaluation', activities: ['Response assessment', 'Plan modification', 'Advanced therapies if needed'] },
      { week: 4, title: 'Surgical Evaluation', activities: ['Surgical candidacy review', 'Procedure planning', 'Patient counseling'] },
      { week: 5, title: 'Treatment Implementation', activities: ['Procedure if indicated', 'Recovery planning', 'Rehabilitation initiation'] },
      { week: 6, title: 'Outcome Assessment', activities: ['Progress evaluation', 'Long-term planning', 'Follow-up scheduling'] }
    ]
  },
  {
    id: 'stroke-prevention-program',
    name: 'Stroke Prevention & Carotid Care Program',
    duration: '12 weeks',
    sessions: 6,
    price: 'On request',
    originalPrice: null,
    category: 'Preventive Care',
    shortDescription: 'Comprehensive stroke risk reduction and vascular health program',
    includes: [
      'Complete stroke risk profiling',
      'Carotid and vertebral duplex ultrasound',
      'CT angiography review',
      'Medical optimization consultation',
      'Interventional planning if indicated',
      '3-month follow-up assessment'
    ],
    expectedOutcomes: [
      'Reduced stroke risk by 60-80%',
      'Optimized medical management',
      'Clear intervention plan if needed',
      'Improved vascular health awareness'
    ],
    targetConditions: [
      'Carotid artery stenosis',
      'Previous TIA or minor stroke',
      'High stroke risk factors',
      'Family history of stroke'
    ],
    successRate: 88,
    completionRate: 94,
    timeline: [
      { week: 1, title: 'Risk Assessment', activities: ['Comprehensive evaluation', 'Baseline testing', 'Risk stratification'] },
      { week: 4, title: 'Diagnostic Workup', activities: ['Advanced imaging', 'Cardiac evaluation', 'Laboratory studies'] },
      { week: 8, title: 'Treatment Optimization', activities: ['Medication adjustment', 'Lifestyle modification', 'Intervention planning'] },
      { week: 12, title: 'Follow-up Assessment', activities: ['Progress evaluation', 'Risk reassessment', 'Long-term planning'] }
    ]
  }
];

export const practitioner = {
  id: 'dr-rajesh-reddy-sannareddy',
  name: 'Dr. Rajesh Reddy Sannareddy',
  title: 'Senior Consultant – Brain, Spine & Endovascular Neurosurgery',
  qualifications: [
    'MBBS (Gold Medalist)',
    'MS (Gold Medalist)', 
    'MRCS (Edinburgh)',
    'MCh (Neurosurgery, Exam Topper)',
    'DNB (Neurosurgery)',
    'FINR (Zurich)'
  ],
  experience: '5000+ neurosurgical operations',
  specializations: [
    'Microvascular & endovascular neurosurgery',
    'Neuro-oncology (glioma, meningioma, skull base)',
    'Minimally invasive spine surgery',
    'Functional neurosurgery (DBS, pain management)',
    'Neurotrauma and emergency care',
    'Stroke intervention (mechanical thrombectomy)'
  ],
  languages: ['English', 'Hindi', 'Telugu'],
  hospital: 'Citizens Multispecialty Hospitals, Nallagandla, Hyderabad',
  address: '1‑100/1/CCH, Citizens Hospital Rd, near Aparna Cyber Life, Nallagandla, Telangana 500019',
  phone: '+91‑9381794243',
  email: 'brainandspinedoctor@gmail.com',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61567486581808',
    instagram: 'https://www.instagram.com/drrajeshreddys/',
    linkedin: 'https://www.linkedin.com/in/brain2spine/',
    twitter: 'https://x.com/dr_rajeshreddy'
  },
  bio: 'Dr. Rajesh Reddy Sannareddy is a highly accomplished neurosurgeon with expertise in comprehensive brain, spine, and endovascular procedures. With gold medal achievements in medical education and advanced fellowship training, he brings cutting-edge techniques to neurological care in Hyderabad.',
  philosophy: 'Empowering minds, connecting stakeholders through compassionate, evidence-based neurological care that combines clinical excellence with innovative technology.',
  rating: 4.9,
  reviewCount: 127,
  availability: 'Monday-Saturday, Emergency 24/7'
};

export const testimonials = [
  {
    id: 1,
    name: 'R.K.',
    service: 'Spine Surgery',
    rating: 5,
    text: 'After years of chronic back pain, Dr. Rajesh Reddy\'s minimally invasive approach gave me my life back. I was walking the same day and back to work within two weeks.',
    verified: true,
    date: '2024-09-15'
  },
  {
    id: 2,
    name: 'S.M.',
    service: 'Brain Tumor Surgery',
    rating: 5,
    text: 'The care and expertise shown during my meningioma surgery was exceptional. Dr. Rajesh explained everything clearly and the cosmetic result exceeded my expectations.',
    verified: true,
    date: '2024-08-22'
  },
  {
    id: 3,
    name: 'P.L.',
    service: 'Stroke Treatment',
    rating: 5,
    text: 'Quick response and expert stroke treatment saved my husband\'s life. The mechanical thrombectomy was performed perfectly and his recovery has been remarkable.',
    verified: true,
    date: '2024-07-10'
  },
  {
    id: 4,
    name: 'A.N.',
    service: 'DBS Surgery',
    rating: 5,
    text: 'My Parkinson\'s symptoms have improved dramatically after DBS surgery. Dr. Rajesh and his team provided excellent care throughout the entire process.',
    verified: true,
    date: '2024-06-18'
  }
];

export const stats = {
  patientsServed: '1200+',
  yearsOfExperience: '15+',
  successRate: '92%',
  rating: 4.9,
  procedures: '5000+',
  recoveryRate: '95%'
};

export const contactInfo = {
  phone: '+91-9381794243',
  email: 'brainandspinedoctor@gmail.com',
  whatsapp: '+91-9381794243',
  address: '1‑100/1/CCH, Citizens Hospital Rd, near Aparna Cyber Life, Nallagandla, Telangana 500019',
  city: 'Hyderabad',
  state: 'Telangana',
  pincode: '500019',
  hours: {
    weekdays: '9:00 AM - 6:00 PM',
    saturday: '9:00 AM - 2:00 PM',
    sunday: 'Emergency Only',
    emergency: '24/7 Emergency Care Available'
  }
};