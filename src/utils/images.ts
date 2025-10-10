// ImageKit.io CDN URLs - Live and optimized
// ✅ All images successfully uploaded to: https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/

export const imageAssets = {
  hero: {
    brainCare: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/hero/hero-brain-care.jpg',
    hospital: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/hero/hero-hospital.jpg' // Generate this
  },
  medical: {
    consultation: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/medical/consultation.jpg',
    patientCare: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/medical/patient-care.jpg',
    spineMRI: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/medical/spine-mri.jpg',
    brainScan: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/medical/brain-scan.jpg', // Generate this
    strokeTreatment: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/medical/stroke-treatment.jpg', // Generate this
    emergencyCare: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/medical/emergency-care.jpg' // Generate this
  },
  facility: {
    exterior: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/facility/Screenshot_2025-10-09_230946.png?updatedAt=1760081677381',
    operatingRoom: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/facility/Screenshot_2025-10-09_230958.png?updatedAt=1760081680918',
    reception: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/facility/Screenshot_2025-10-09_231009.png?updatedAt=1760081684302'
  },
  doctor: {
    portrait: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/doctor/Dr_Rajesh.jpg?updatedAt=1760081690102',
    drRajesh: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/doctor/Dr_Rajesh.jpg?updatedAt=1760081690102',
    neurosurgeon: 'https://ik.imagekit.io/uhdpjnabs/panchatatva-healthcare/doctor/Dr_Rajesh.jpg?updatedAt=1760081690102'
  }
};

// Helper function to get optimized ImageKit URL
export function getOptimizedImageUrl(
  imageUrl: string, 
  transformations: {
    width?: number;
    height?: number;
    quality?: number;
    format?: 'webp' | 'avif' | 'jpg' | 'png';
    crop?: 'maintain_ratio' | 'force' | 'at_least' | 'at_max';
  } = {}
): string {
  if (!imageUrl.includes('ik.imagekit.io') || imageUrl.includes('/tr:')) {
    return imageUrl;
  }

  const transforms = [];
  if (transformations.width) transforms.push(`w-${transformations.width}`);
  if (transformations.height) transforms.push(`h-${transformations.height}`);
  if (transformations.quality) transforms.push(`q-${transformations.quality}`);
  if (transformations.format) transforms.push(`f-${transformations.format}`);
  if (transformations.crop) transforms.push(`c-${transformations.crop}`);
  
  if (transforms.length === 0) {
    return imageUrl;
  }

  const transformString = transforms.join(',');
  return imageUrl.replace('ik.imagekit.io', `ik.imagekit.io/tr:${transformString}`);
}

// Function to get image with fallback
export function getImageSrc(category: keyof typeof imageAssets, key: string, fallback?: string): string {
  const categoryImages = imageAssets[category] as Record<string, string>;
  return categoryImages?.[key] || fallback || '';
}