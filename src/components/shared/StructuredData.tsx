export const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "name": "Movement Lab",
  "description": "Shivpuri's First Robotic Physiotherapy Clinic",
  "url": "https://movementlab.in",
  "logo": "https://movementlab.in/logo.png",
  "image": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Karera",
    "addressLocality": "Shivpuri",
    "addressRegion": "Madhya Pradesh",
    "postalCode": "473660",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "25.4667",
    "longitude": "78.1333"
  },
  "telephone": "+91-0000000000",
  "email": "contact@movementlab.in",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "20:00"
    }
  ],
  "medicalSpecialty": [
    "Physiotherapy",
    "Robotic Rehabilitation",
    "Sports Medicine",
    "Pain Management"
  ],
  "priceRange": "$$"
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
