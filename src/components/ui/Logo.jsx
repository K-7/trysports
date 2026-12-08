import { BRAND } from '../../data/site.js'

/**
 * PLACEHOLDER LOGO. TODO(client): replace with the real Trysports logo.
 *
 * To swap: drop the file in public/brand/ (e.g. logo.svg) and change the body
 * of this component to render `<img src="/brand/logo.svg" alt={BRAND} />`.
 * Every usage (header, menu, footer) goes through this one component.
 *
 * variant="mark"     the square mark only
 * variant="wordmark" mark plus the TRYSPORTS wordmark
 */
export default function Logo({ variant = 'wordmark', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" role="img" aria-label={BRAND}>
        <rect width="64" height="64" rx="12" fill="var(--color-volt)" />
        <path d="M14 16h36v10H37v26H27V26H14z" fill="var(--color-pitch)" />
      </svg>
      {variant === 'wordmark' && (
        <span className="font-display text-2xl leading-none font-extrabold tracking-[0.08em] text-bone uppercase">
          Try<span className="text-volt">sports</span>
        </span>
      )}
    </span>
  )
}
