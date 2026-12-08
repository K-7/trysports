import { describe, it, expect } from 'vitest'
import {
  normalisePhone,
  validateEnquiry,
  buildEnquiryMessage,
  buildMailtoUrl,
  telHref,
} from './enquiry.js'
import { isPhoneConfigured, EMAIL } from '../data/site.js'

const valid = { name: 'Asha', phone: '98765 43210' }

describe('normalisePhone', () => {
  it('strips formatting and keeps a leading plus', () => {
    expect(normalisePhone('+91 98765-43210')).toBe('+919876543210')
  })
})

describe('validateEnquiry', () => {
  it('accepts a valid name and phone', () => {
    expect(validateEnquiry(valid).valid).toBe(true)
  })

  it('rejects a short name', () => {
    expect(validateEnquiry({ ...valid, name: 'A' }).errors.name).toBeTruthy()
  })

  it('rejects an empty phone', () => {
    expect(validateEnquiry({ ...valid, phone: '' }).errors.phone).toBeTruthy()
  })

  it.each(['12345', 'abc'])('rejects phone %s', (phone) => {
    expect(validateEnquiry({ ...valid, phone }).errors.phone).toBeTruthy()
  })

  it.each(['+91 98765 43210', '09876543210'])('accepts phone %s', (phone) => {
    expect(validateEnquiry({ ...valid, phone }).errors.phone).toBeUndefined()
  })

  it('rejects a bad email but allows an empty one', () => {
    expect(validateEnquiry({ ...valid, email: 'nope' }).errors.email).toBeTruthy()
    expect(validateEnquiry({ ...valid, email: '' }).errors.email).toBeUndefined()
  })

  it('validates participants as a positive whole number', () => {
    expect(validateEnquiry({ ...valid, participants: '0' }).errors.participants).toBeTruthy()
    expect(validateEnquiry({ ...valid, participants: 'abc' }).errors.participants).toBeTruthy()
    expect(validateEnquiry({ ...valid, participants: '250' }).errors.participants).toBeUndefined()
  })
})

describe('buildEnquiryMessage', () => {
  it('starts with the brand line and omits empty fields', () => {
    const text = buildEnquiryMessage({ name: 'Asha', phone: '98765 43210', email: '' })
    expect(text.startsWith('New enquiry from the Trysports website')).toBe(true)
    expect(text).toContain('Name: Asha')
    expect(text).not.toContain('Email:')
  })
})

describe('buildMailtoUrl', () => {
  it('uses the event type in the subject', () => {
    const url = buildMailtoUrl({ ...valid, eventType: 'Tournament' })
    expect(url.startsWith(`mailto:${EMAIL}`)).toBe(true)
    expect(decodeURIComponent(url)).toContain('subject=Event enquiry — Tournament')
  })
})

describe('placeholder phone', () => {
  it('is not configured, so no tel: link ships', () => {
    expect(isPhoneConfigured()).toBe(false)
    expect(telHref()).toBeNull()
  })
})
