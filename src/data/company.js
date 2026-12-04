/**
 * Single source of truth for public contact details. Used by the footer,
 * the contact page and the Organization structured data.
 *
 * TODO: confirm these before launch. The phone number is the common Indian
 * sample number and the email domain (nexcrest.com) differs from the website
 * domain (nexcrestit.com).
 */
export const company = {
  legalName: 'NexCrest IT LLP',
  name: 'NexCrest IT',
  siteUrl: 'https://nexcrestit.com',
  phone: '+919876543210',
  phoneDisplay: '+91 98765 43210',
  email: 'info@nexcrest.com',
  supportEmail: 'support@nexcrest.com',
  address: {
    streetAddress: '',
    addressLocality: 'Kozhikode',
    addressRegion: 'Kerala',
    postalCode: '',
    addressCountry: 'IN',
  },
  // Official profiles: shown in the footer and listed as sameAs in the
  // Organization structured data. Add Clutch, GoodFirms etc. here when created.
  social: {
    linkedin: 'https://www.linkedin.com/company/nexcrestit/',
    instagram: 'https://www.instagram.com/nexcrest_it/',
    googleBusiness: 'https://maps.app.goo.gl/X2uQ4hC8pyqv121o9',
  },
};

company.sameAs = Object.values(company.social);
