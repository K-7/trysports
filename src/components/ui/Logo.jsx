import { BRAND } from '../../data/site.js'

/**
 * The Trysports logo. Every usage (header, menu, footer) goes through here.
 *
 * Assets live in public/brand/, generated from the master file public/logo.png
 * (trimmed and resized to 600px wide):
 *   logo-volt.*   volt (#c6ff00) mark, bone "SPORTS": matches the site theme,
 *                 used on the dark backgrounds (default)
 *   logo-light.*  client's original red mark, bone "SPORTS" (kept for reference)
 *   logo.*        original colours (black "SPORTS"): for light backgrounds
 *
 * Height is set by the caller via className (default scales up from mobile);
 * width follows from the intrinsic aspect ratio, so nothing shifts on load.
 */
const WIDTH = 600
const HEIGHT = 294

export default function Logo({ tone = 'light', className = 'h-12 sm:h-14', eager = false }) {
  const base = tone === 'dark' ? '/brand/logo' : '/brand/logo-volt'

  return (
    <picture className="inline-block shrink-0">
      <source srcSet={`${base}.webp`} type="image/webp" />
      <img
        src={`${base}.png`}
        alt={BRAND}
        width={WIDTH}
        height={HEIGHT}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`block w-auto max-w-full select-none ${className}`}
        draggable="false"
      />
    </picture>
  )
}
