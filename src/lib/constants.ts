/**
 * Business Constants for URBAN PROJET 77
 */

export const BUSINESS = {
  name: 'URBAN PROJET 77',
  legalName: 'URBAN PROJET 77',
  address: {
    street: '122B Rue de Vaux',
    city: 'Chamigny',
    postalCode: '77260',
    department: 'Seine-et-Marne',
    departmentCode: '77',
    country: 'France',
  },
  phone: '09 51 68 80 67',
  // WhatsApp Business number (must be a mobile number, not landline)
  // Leave empty to hide WhatsApp CTAs if no mobile number available
  whatsappPhone: '', // Example: '06 12 34 56 78'
  email: 'contact@urbanprojet77.com',
  siret: '', // To be filled from extraction
  naf: '', // To be filled if available
  website: 'https://urbanprojet77.com',
} as const;

export const NAP = {
  name: BUSINESS.name,
  address: `${BUSINESS.address.street}, ${BUSINESS.address.postalCode} ${BUSINESS.address.city}`,
  phone: BUSINESS.phone,
} as const;

export const SEO_DEFAULTS = {
  siteName: BUSINESS.name,
  defaultTitle: `Bureau d'étude VRD & Paysagiste 77 | ${BUSINESS.name} Chamigny`,
  defaultDescription: `Expert en aménagement paysager, VRD et conception de maisons individuelles en Seine-et-Marne (77). Basé à Chamigny. Devis gratuit pour particuliers et professionnels.`,
  locale: 'fr_FR',
  region: 'Seine-et-Marne',
  regionCode: '77',
} as const;

