export interface ImageRequirement {
  id: string;
  name: string;
  prompt: string;
  size: string;
  category: 'hero' | 'medical' | 'facility' | 'procedure' | 'doctor' | 'ui';
  priority: 'high' | 'medium' | 'low';
  usage: string[];
  folder: string;
}

export const requiredImages: ImageRequirement[] = [
  {
    id: 'hero-brain-care',
    name: 'hero-brain-care.jpg',
    prompt: 'Professional medical illustration of a human brain with gentle neural connections, soft blue and teal colors, modern healthcare aesthetic, calming and trustworthy feeling, high quality medical photography style, clean background',
    size: '1920x1080',
    category: 'hero',
    priority: 'high',
    usage: ['HomePage hero section', 'About page header'],
    folder: 'hero'
  },
  {
    id: 'neurosurgeon-consultation',
    name: 'consultation.jpg',
    prompt: 'Professional Indian neurosurgeon in white coat consulting with patient, modern clinic setting, warm lighting, stethoscope, medical charts on tablet, reassuring and professional atmosphere, high quality photography',
    size: '1200x800',
    category: 'medical',
    priority: 'high',
    usage: ['Services page', 'Booking page', 'About page'],
    folder: 'medical'
  },
  {
    id: 'brain-surgery-room',
    name: 'brain-surgery-room.jpg',
    prompt: 'Modern neurosurgery operating room with advanced equipment, clean sterile environment, surgical lights, monitors showing brain scans, professional medical setting, no people visible',
    size: '1200x800',
    category: 'facility',
    priority: 'high',
    usage: ['Services page', 'About page facilities section'],
    folder: 'facility'
  },
  {
    id: 'spine-mri-scan',
    name: 'spine-mri.jpg',
    prompt: 'Clear MRI scan image of human spine, medical diagnostic quality, professional radiology presentation, clean background, medical illustration style, high contrast',
    size: '800x1000',
    category: 'medical',
    priority: 'high',
    usage: ['Spine services', 'Programs page'],
    folder: 'medical'
  },
  {
    id: 'stroke-treatment',
    name: 'stroke-treatment.jpg',
    prompt: 'Medical illustration of stroke treatment procedure, brain blood vessels, thrombectomy visualization, educational medical diagram style, professional healthcare graphics, anatomical accuracy',
    size: '1000x800',
    category: 'medical',
    priority: 'high',
    usage: ['Stroke services', 'Emergency care section'],
    folder: 'medical'
  },
  {
    id: 'doctor-profile-professional',
    name: 'dr-rajesh-professional.jpg',
    prompt: 'Professional headshot of confident Indian neurosurgeon, white medical coat, warm smile, stethoscope, hospital background, trustworthy and experienced appearance, studio lighting',
    size: '800x800',
    category: 'doctor',
    priority: 'high',
    usage: ['About page', 'Doctor profile', 'Testimonials'],
    folder: 'doctor'
  },
  {
    id: 'modern-clinic-reception',
    name: 'clinic-reception.jpg',
    prompt: 'Modern medical clinic reception area, comfortable seating, professional staff, clean contemporary design, welcoming atmosphere, Indian healthcare facility, bright lighting',
    size: '1200x800',
    category: 'facility',
    priority: 'medium',
    usage: ['Contact page', 'About page', 'HomePage'],
    folder: 'facility'
  },
  {
    id: 'patient-care-comfort',
    name: 'patient-care.jpg',
    prompt: 'Compassionate healthcare scene, doctor explaining treatment to elderly patient and family, hospital room, caring and professional interaction, Indian healthcare setting',
    size: '1200x800',
    category: 'medical',
    priority: 'high',
    usage: ['Programs page', 'Patient testimonials', 'Care philosophy'],
    folder: 'medical'
  },
  {
    id: 'emergency-ambulance',
    name: 'emergency-care.jpg',
    prompt: 'Emergency medical response, ambulance and paramedics, urgent care setting, professional emergency healthcare, Indian emergency services, action scene',
    size: '1200x600',
    category: 'medical',
    priority: 'high',
    usage: ['Emergency banner', 'Stroke hotline section'],
    folder: 'medical'
  },
  {
    id: 'telemedicine-consultation',
    name: 'telemedicine.jpg',
    prompt: 'Doctor conducting video consultation on laptop, modern telemedicine setup, professional home office, digital healthcare technology, clear video call interface',
    size: '1000x800',
    category: 'medical',
    priority: 'medium',
    usage: ['Online consultation services', 'Digital health section'],
    folder: 'medical'
  }
];

// Dynamic image loading function for Vite
async function loadImage(path: string): Promise<string> {
  try {
    const module = await import(path);
    return module.default;
  } catch (error) {
    console.warn(`Failed to load image: ${path}`, error);
    return '';
  }
}

// Image asset paths - these will be loaded dynamically
export const imageAssets = {
  hero: {
    brainCare: '../assets/images/hero/hero-brain-care.jpg',
    consultation: '../assets/images/medical/consultation.jpg'
  },
  medical: {
    brainSurgery: '', // TODO: Generate this image
    spineMRI: '../assets/images/medical/spine-mri.jpg',
    strokeTreatment: '', // TODO: Generate this image
    patientCare: '../assets/images/medical/patient-care.jpg',
    telemedicine: '', // TODO: Generate this image
    emergencyCare: '' // TODO: Generate this image
  },
  facility: {
    clinicReception: '', // TODO: Generate this image
    operatingRoom: '' // TODO: Generate this image
  },
  doctor: {
    drRajeshProfessional: '../assets/images/doctor/doctor-portrait.jpg'
  }
};

// Helper to get image URL
export async function getImageUrl(category: keyof typeof imageAssets, key: string): Promise<string> {
  const categoryImages = imageAssets[category] as Record<string, string>;
  const imagePath = categoryImages?.[key];
  
  if (!imagePath) {
    return '';
  }
  
  return await loadImage(imagePath);
}

// Function to get image with fallback
export function getImageSrc(category: keyof typeof imageAssets, key: string, fallback?: string): string {
  const categoryImages = imageAssets[category] as Record<string, string>;
  return categoryImages?.[key] || fallback || imageAssets.hero.brainCare;
}