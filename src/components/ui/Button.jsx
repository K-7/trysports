import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

const BASE =
  'group inline-flex min-h-12 items-center justify-center gap-3 px-8 py-3.5 font-body text-[0.8125rem] font-semibold uppercase tracking-[0.16em] ' +
  'transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50'

const VARIANTS = {
  // Volt fill, dark text. The primary action.
  primary: `${BASE} bg-volt text-pitch hover:bg-bone`,
  // Outlined on a dark ground.
  ghost: `${BASE} border border-bone/30 text-bone hover:border-volt hover:text-volt`,
  // Dark fill, for use on volt backgrounds.
  dark: `${BASE} bg-pitch text-bone hover:bg-carbon`,
}

export default function Button({
  to,
  href,
  variant = 'primary',
  arrow = false,
  className = '',
  children,
  ...rest
}) {
  const classes = `${VARIANTS[variant]} ${className}`

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <Icon
          name="arrowRight"
          aria-hidden="true"
          className="text-[0.85em] transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    )
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  )
}
