/**
 * Single source of truth for business identity and contact details.
 *
 * The phone constants drive tel: links, wa.me links, the WhatsApp button, the
 * footer and the Organization JSON-LD. Change the number here and nowhere else.
 * While PHONE_E164 contains an "x", the UI ships no dead tel:/wa.me links and
 * the enquiry form falls back to email.
 */

export const BRAND = 'Trysports'
export const TAGLINE = 'Multisports event management'

// TODO(client): real phone number
export const PHONE_E164 = '+91XXXXXXXXXX'
export const PHONE_DISPLAY = '+91 XXXXX XXXXX'
export const WHATSAPP = '91XXXXXXXXXX' // wa.me form: country code, no '+'

// TODO(client): confirm the contact email address
export const EMAIL = 'contact@trysports.in'
export const SITE_URL = 'https://trysports.in'
export const SITE_DISPLAY = 'trysports.in'

// TODO(client): exact address / town within Coorg
export const ADDRESS = {
  locality: 'Coorg',
  region: 'Karnataka',
  country: 'India',
  countryCode: 'IN',
}

export const ADDRESS_LINE = 'Coorg (Kodagu), Karnataka, India'

export const isPhoneConfigured = () => !/x/i.test(PHONE_E164)

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const EVENT_TYPES = [
  'Tournament',
  'League',
  'Marathon / Run',
  'Corporate Sports Day',
  'School / College Meet',
  'Adventure / Outdoor Event',
  'Other',
]

// TODO(client): social profile links, e.g. { label: 'Instagram', href: 'https://…', icon: 'instagram' }
export const SOCIALS = []
