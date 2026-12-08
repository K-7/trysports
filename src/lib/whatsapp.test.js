import { describe, it, expect, vi } from 'vitest'

// Phone configured, with no separate WhatsApp constant to drift out of sync.
vi.mock('../data/site.js', async (orig) => ({
  ...(await orig()),
  PHONE_E164: '+919876543210',
  isPhoneConfigured: () => true,
}))

const { whatsappHref, buildWhatsAppUrl, telHref } = await import('./enquiry.js')

describe('with a configured phone number', () => {
  it('derives the wa.me number from PHONE_E164', () => {
    expect(whatsappHref('hi')).toBe('https://wa.me/919876543210?text=hi')
    expect(buildWhatsAppUrl({ name: 'Asha' })).toMatch(/^https:\/\/wa\.me\/919876543210\?text=/)
  })

  it('ships a tel: link', () => {
    expect(telHref()).toBe('tel:+919876543210')
  })
})
