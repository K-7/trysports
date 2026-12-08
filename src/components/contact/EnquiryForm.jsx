import { useState } from 'react'
import { EVENT_TYPES, isPhoneConfigured } from '../../data/site.js'
import {
  validateEnquiry,
  buildWhatsAppUrl,
  buildMailtoUrl,
  openEnquiry,
} from '../../lib/enquiry.js'
import Icon from '../ui/Icon.jsx'

const EMPTY = {
  name: '',
  phone: '',
  email: '',
  eventType: '',
  date: '',
  participants: '',
  message: '',
}

const inputClass =
  'w-full border-0 border-b border-mist/50 bg-transparent px-0 py-3 text-bone placeholder:text-mist/60 ' +
  'transition-colors focus:border-volt focus:outline-none'

function Field({ id, label, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-body text-[0.6875rem] font-semibold tracking-[0.22em] text-volt uppercase"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-[#ff7a7a]">
          {error}
        </p>
      )}
    </div>
  )
}

/**
 * Composes the enquiry into a prefilled WhatsApp message (or an email when no
 * phone number is configured). There is no backend — see the README.
 */
export default function EnquiryForm() {
  const [fields, setFields] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const viaWhatsApp = isPhoneConfigured()

  const update = (key) => (event) => {
    setFields((prev) => ({ ...prev, [key]: event.target.value }))
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  const blur = (key) => () => {
    const { errors: next } = validateEnquiry(fields)
    setErrors((prev) => ({ ...prev, [key]: next[key] }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const { valid, errors: next } = validateEnquiry(fields)
    setErrors(next)

    if (!valid) {
      const firstInvalid = Object.keys(next)[0]
      document.getElementById(firstInvalid)?.focus()
      return
    }

    openEnquiry(viaWhatsApp ? buildWhatsAppUrl(fields) : buildMailtoUrl(fields))
    setSent(true)
  }

  const errorProps = (key) =>
    errors[key]
      ? { 'aria-invalid': true, 'aria-describedby': `${key}-error` }
      : {}

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-9">
      <div className="grid gap-9 sm:grid-cols-2">
        <Field id="name" label="Your name *" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={update('name')}
            onBlur={blur('name')}
            placeholder="Your name"
            className={inputClass}
            {...errorProps('name')}
          />
        </Field>

        <Field id="phone" label="Phone *" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={update('phone')}
            onBlur={blur('phone')}
            placeholder="98765 43210"
            className={inputClass}
            {...errorProps('phone')}
          />
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={update('email')}
            onBlur={blur('email')}
            placeholder="you@example.com"
            className={inputClass}
            {...errorProps('email')}
          />
        </Field>

        <Field id="eventType" label="Type of event">
          <select
            id="eventType"
            name="eventType"
            value={fields.eventType}
            onChange={update('eventType')}
            className={`${inputClass} appearance-none`}
          >
            <option value="">Select…</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type} className="bg-carbon">
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field id="date" label="Event date">
          <input
            id="date"
            name="date"
            type="date"
            value={fields.date}
            onChange={update('date')}
            className={inputClass}
          />
        </Field>

        <Field id="participants" label="Approx. participants" error={errors.participants}>
          <input
            id="participants"
            name="participants"
            type="number"
            inputMode="numeric"
            min="1"
            value={fields.participants}
            onChange={update('participants')}
            onBlur={blur('participants')}
            placeholder="250"
            className={inputClass}
            {...errorProps('participants')}
          />
        </Field>
      </div>

      <Field id="message" label="Anything else we should know?">
        <textarea
          id="message"
          name="message"
          rows={4}
          value={fields.message}
          onChange={update('message')}
          placeholder="Sport, venue, number of teams, anything we should know…"
          className={`${inputClass} resize-none`}
        />
      </Field>

      <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="group inline-flex min-h-12 items-center justify-center gap-3 bg-volt px-9 py-4 font-body text-[0.8125rem] font-semibold tracking-[0.16em] text-pitch uppercase transition-colors duration-300 hover:bg-bone"
        >
          <Icon name={viaWhatsApp ? 'whatsapp' : 'envelope'} aria-hidden="true" />
          {viaWhatsApp ? 'Send via WhatsApp' : 'Send by email'}
        </button>

        <p className="text-sm text-mist">
          {viaWhatsApp
            ? 'Opens WhatsApp with your details filled in.'
            : 'Opens your email app with your details filled in.'}
        </p>
      </div>

      {sent && (
        <p
          role="status"
          className="flex items-start gap-3 border border-volt/40 bg-carbon px-6 py-5 text-[0.9375rem] text-bone"
        >
          <Icon name="check" className="mt-1 shrink-0 text-volt" aria-hidden="true" />
          <span>
            Your enquiry is ready to send. If nothing opened, check that pop-ups
            are allowed, or reach us on the details alongside.
          </span>
        </p>
      )}
    </form>
  )
}
