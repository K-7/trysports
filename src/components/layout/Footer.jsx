import { Link } from 'react-router-dom'
import { BRAND, TAGLINE, NAV, EMAIL, ADDRESS_LINE, SOCIALS, PHONE_DISPLAY } from '../../data/site.js'
import { telHref } from '../../lib/enquiry.js'
import Logo from '../ui/Logo.jsx'
import Icon from '../ui/Icon.jsx'

export default function Footer() {
  const tel = telHref()

  return (
    <footer className="border-t border-line bg-carbon px-6 py-16 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="h-14 sm:h-16" />
          <p className="mt-5 max-w-sm text-mist">
            {TAGLINE}. Tournaments, leagues, marathons and sports days, run end to end from Coorg.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="kicker">Explore</p>
          <ul className="mt-5 space-y-3">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-bone transition-colors hover:text-volt">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="kicker">Get in touch</p>
          <ul className="mt-5 space-y-3 text-bone">
            <li className="flex items-start gap-3">
              <Icon name="location" className="mt-1.5 w-4 text-volt" />
              {ADDRESS_LINE}
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-start gap-3 break-all hover:text-volt">
                <Icon name="envelope" className="mt-1.5 w-4 shrink-0 text-volt" />
                {EMAIL}
              </a>
            </li>
            {tel && (
              <li>
                <a href={tel} className="flex items-start gap-3 hover:text-volt">
                  <Icon name="phone" className="mt-1.5 w-4 text-volt" />
                  {PHONE_DISPLAY}
                </a>
              </li>
            )}
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-volt"
                >
                  <Icon name={s.icon} className="w-4 text-volt" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-14 max-w-7xl border-t border-line pt-6 text-sm text-mist">
        &copy; {new Date().getFullYear()} {BRAND}. All rights reserved.
      </p>
    </footer>
  )
}
