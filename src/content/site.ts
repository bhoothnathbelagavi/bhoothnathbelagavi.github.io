/**
 * Central site/business configuration.
 * Keep factual/operational details here so they are easy to review and update.
 * Do not invent official information; mark unknown values clearly.
 */
export const siteConfig = {
  name: 'Bhootnath',
  businessName: 'Shree Bhoothnath General Stores',
  businessShortName: 'SBGS',
  // Confirm production domain before launch.
  siteUrl: 'https://bhoothnathbelagavi.com',
  // Primary map listing (owner-provided).
  googleMapsUrl: 'https://maps.app.goo.gl/XFL1BHrNv3wNR4qe9',
  // Discreet contact (owner-provided). Do not display repeatedly across the site.
  phone: '+918073354674',
  phoneDisplay: '+91 80733 54674',
  whatsappUrl: 'https://wa.me/918073354674',
  // Social links: set real URLs when available. Leave empty string to hide.
  social: {
    instagram: '',
    facebook: '',
    whatsapp: 'https://wa.me/918073354674'
  },
  location: {
    locality: 'Bhootnath',
    near: 'Belagavi',
    region: 'Karnataka',
    country: 'IN',
    // Approximate/owner-confirmed coordinates can be added here when verified.
    // latitude: 0,
    // longitude: 0,
  },
  // Visitor info based on local observations (not official). Keep wording cautious.
  visitorInfo: {
    indicativeFees: {
      twoWheelerINR: 20,
      fourWheelerINR: 50,
      pedestrianINR: 0
    },
    reportedFeeHours: { open: '07:00', close: '19:00' }
  }
} as const;

export type SiteConfig = typeof siteConfig;
