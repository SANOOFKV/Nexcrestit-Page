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
  // Add LinkedIn, Instagram, Facebook, Clutch, Google Business Profile URLs here.
  sameAs: [],
};
