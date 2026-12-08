/**
 * CSS-only infinite ticker. The track holds two copies of the items and is
 * shifted by half its width, so the loop is seamless. Decorative, so hidden
 * from assistive tech.
 */
export default function Marquee({ items }) {
  const track = [...items, ...items]
  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {track.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-3xl font-bold tracking-wide uppercase sm:text-4xl">
              {item}
            </span>
            <span className="h-2 w-2 rotate-45 bg-current" />
          </span>
        ))}
      </div>
    </div>
  )
}
