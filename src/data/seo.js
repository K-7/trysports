import { BRAND, SITE_URL, EMAIL, ADDRESS, PHONE_E164, isPhoneConfigured } from './site.js'

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.jpg`

export const seo = {
  '/': {
    title: 'Trysports | Multisports Event Management in Coorg',
    description:
      'Trysports plans and runs tournaments, leagues, marathons, corporate sports days and school meets across Coorg and Karnataka. End-to-end multisports event management.',
  },
  '/about': {
    title: 'About Trysports | Sports Event Management, Coorg',
    description:
      'Meet Trysports, a Coorg-based multisports event management company. Our story, our values and how we deliver sports events people remember.',
  },
  '/contact': {
    title: 'Contact Trysports | Plan Your Sports Event',
    description:
      'Tell Trysports about your tournament, marathon or sports day. Send an enquiry and we will get back to you with a plan for your event.',
  },
  '/404': {
    title: 'Page not found | Trysports',
    description: 'This page could not be found. Head back to the Trysports home page.',
  },
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND,
    url: SITE_URL,
    email: EMAIL,
    areaServed: 'Coorg, Karnataka, India',
    address: {
      '@type': 'PostalAddress',
      addressLocality: ADDRESS.locality,
      addressRegion: ADDRESS.region,
      addressCountry: ADDRESS.countryCode,
    },
    ...(isPhoneConfigured() ? { telephone: PHONE_E164 } : {}),
  }
}
