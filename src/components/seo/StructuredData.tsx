import React from 'react';

interface StructuredDataProps {
  type: 'organization' | 'service' | 'person';
  data: any;
}

export function StructuredData({ type, data }: StructuredDataProps) {
  const generateOrganizationSchema = () => ({
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "name": "PANCHATATVA HEALTHCARE LLP",
    "url": window.location.origin,
    "description": "Excellence in Neurological Care - Brain, Spine & Endovascular Surgery in Hyderabad",
    "medicalSpecialty": "Neurosurgery",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1-100/1/CCH, Citizens Hospital Rd, near Aparna Cyber Life",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "postalCode": "500019",
      "addressCountry": "IN"
    },
    "telephone": "+919381794243",
    "email": "brainandspinedoctor@gmail.com",
    "openingHours": [
      "Mo-Fr 09:00-18:00",
      "Sa 09:00-14:00"
    ],
    "priceRange": "₹₹₹",
    "paymentAccepted": ["Cash", "Credit Card", "Insurance"],
    "currenciesAccepted": "INR",
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61567486581808",
      "https://www.instagram.com/drrajeshreddys/",
      "https://www.linkedin.com/in/brain2spine/",
      "https://x.com/dr_rajeshreddy"
    ]
  });

  const generatePersonSchema = () => ({
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Dr. Rajesh Reddy Sannareddy",
    "jobTitle": "Senior Consultant - Brain, Spine & Endovascular Neurosurgery",
    "description": "MBBS (Gold Medalist), MS (Gold Medalist), MRCS (Edinburgh), MCh (Neurosurgery), DNB (Neurosurgery), FINR (Zurich)",
    "url": `${window.location.origin}/about`,
    "worksFor": {
      "@type": "MedicalClinic",
      "name": "PANCHATATVA HEALTHCARE LLP"
    },
    "medicalSpecialty": [
      "Neurosurgery",
      "Endovascular Surgery",
      "Spine Surgery",
      "Stroke Care"
    ],
    "alumniOf": "Various Medical Institutions",
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61567486581808",
      "https://www.instagram.com/drrajeshreddys/",
      "https://www.linkedin.com/in/brain2spine/",
      "https://x.com/dr_rajeshreddy"
    ]
  });

  const generateServiceSchema = (service: any) => ({
    "@context": "https://schema.org",
    "@type": "MedicalTherapy",
    "name": service.name || data.name,
    "description": service.description || data.description,
    "medicalSpecialty": "Neurosurgery",
    "areaServed": "Hyderabad, Telangana, India",
    "provider": {
      "@type": "MedicalClinic",
      "name": "PANCHATATVA HEALTHCARE LLP"
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": "0",
      "availability": "https://schema.org/InStock",
      "validFrom": new Date().toISOString()
    }
  });

  const getSchema = () => {
    switch (type) {
      case 'organization':
        return generateOrganizationSchema();
      case 'person':
        return generatePersonSchema();
      case 'service':
        return generateServiceSchema(data);
      default:
        return {};
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(getSchema()) }}
    />
  );
}