import { BRAND, EMAIL, PHONE_E164, isPhoneConfigured } from '../data/site.js'

/** wa.me form of the configured number: digits only, no '+'. */
const waNumber = () => PHONE_E164.replace(/\D/g, '')

/** Strips formatting from a typed phone number, preserving a leading '+'. */
export function normalisePhone(value = '') {
  const trimmed = String(value).trim()
  const plus = trimmed.startsWith('+') ? '+' : ''
  return plus + trimmed.replace(/[^\d]/g, '')
}

/**
 * Indian mobile numbers: ten digits beginning 6-9, optionally prefixed with
 * +91, 91, or a trunk 0.
 */
const PHONE_PATTERN = /^(?:\+?91|0)?[6-9]\d{9}$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateEnquiry(fields = {}) {
  const { name = '', phone = '', email = '', participants = '' } = fields
  const errors = {}

  if (name.trim().length < 2) {
    errors.name = 'Please tell us your name.'
  }

  const digits = normalisePhone(phone)
  if (!digits) {
    errors.phone = 'A phone number lets us call you back.'
  } else if (!PHONE_PATTERN.test(digits)) {
    errors.phone = 'That does not look like a valid Indian mobile number.'
  }

  if (email.trim() && !EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Please check this email address.'
  }

  if (String(participants).trim() && !/^[1-9]\d*$/.test(String(participants).trim())) {
    errors.participants = 'Please enter a whole number of participants.'
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

/** Plain-text enquiry body, shared by both the WhatsApp and email paths. */
export function buildEnquiryMessage(fields = {}) {
  const { name, phone, email, eventType, date, participants, message } = fields

  const field = (label, value) => {
    const text = String(value ?? '').trim()
    return text ? `${label}: ${text}` : null
  }

  const lines = [
    `New enquiry from the ${BRAND} website`,
    '',
    field('Name', name),
    field('Phone', phone),
    field('Email', email),
    field('Event', eventType),
    field('Date', date),
    field('Participants', participants),
  ].filter((line) => line !== null)

  const body = String(message ?? '').trim()
  if (body) lines.push('', 'Message:', body)

  return lines.join('\n')
}

export function buildWhatsAppUrl(fields = {}) {
  return `https://wa.me/${waNumber()}?text=${encodeURIComponent(buildEnquiryMessage(fields))}`
}

export function buildMailtoUrl(fields = {}) {
  const subject = fields.eventType
    ? `Event enquiry — ${fields.eventType}`
    : 'Event enquiry'
  return (
    `mailto:${EMAIL}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(buildEnquiryMessage(fields))}`
  )
}

/** null when no real number has been configured yet, so no dead links ship. */
export const telHref = () => (isPhoneConfigured() ? `tel:${PHONE_E164}` : null)

export const whatsappHref = (text = '') =>
  isPhoneConfigured()
    ? `https://wa.me/${waNumber()}${text ? `?text=${encodeURIComponent(text)}` : ''}`
    : null

/**
 * Opens a composed URL in a new tab, falling back to same-tab navigation when
 * a popup blocker refuses the window.
 */
export function openEnquiry(url) {
  if (typeof window === 'undefined') return false
  const opened = window.open(url, '_blank', 'noopener,noreferrer')
  if (!opened) window.location.href = url
  return true
}
