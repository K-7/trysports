import { BRAND, EMAIL, PHONE_DISPLAY, ADDRESS_LINE, SOCIALS } from '../../data/site.js'
import { telHref, whatsappHref } from '../../lib/enquiry.js'
import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'

function Row({ icon, label, children }) {
  return (
    <li className="flex gap-5 border-b border-line py-6">
      <Icon name={icon} className="mt-1 w-5 shrink-0 text-volt" aria-hidden="true" />
      <div>
        <p className="font-body text-[0.625rem] font-semibold tracking-[0.24em] text-mist uppercase">
          {label}
        </p>
        <div className="mt-2 text-bone">{children}</div>
      </div>
    </li>
  )
}

export default function ContactDetails() {
  const tel = telHref()
  const wa = whatsappHref(`Hello ${BRAND}, I would like to enquire about an event.`)

  return (
    <div>
      <ul className="border-t border-line">
        <Row icon="location" label="Based in">
          <address className="not-italic">{ADDRESS_LINE}</address>
          {/* TODO(client): add the street address and service area */}
        </Row>

        <Row icon="envelope" label="Email">
          <a href={`mailto:${EMAIL}`} className="break-all transition-colors hover:text-volt">
            {EMAIL}
          </a>
        </Row>

        {tel && (
          <Row icon="phone" label="Call">
            <a href={tel} className="transition-colors hover:text-volt">
              {PHONE_DISPLAY}
            </a>
          </Row>
        )}

        {SOCIALS.map((s) => (
          <Row key={s.label} icon={s.icon} label={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-volt">
              {s.label}
            </a>
          </Row>
        ))}
      </ul>

      {wa && (
        <Button href={wa} variant="ghost" className="mt-9">
          Chat on WhatsApp
        </Button>
      )}

      {/* TODO(client): point the map at the exact office or ground */}
      <div className="mt-12 aspect-[4/3] w-full overflow-hidden border border-line">
        <iframe
          title={`${BRAND} location: Bangalore, Karnataka`}
          src="https://www.google.com/maps?q=Bangalore,+Karnataka&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full grayscale invert-[0.9] contrast-[0.9]"
        />
      </div>
    </div>
  )
}
