/** Shorter hero for inner pages. Renders the page's single h1. */
export default function PageHero({ eyebrow, title, lead, image }) {
  return (
    <section className="relative overflow-hidden px-6 pt-40 pb-16 sm:px-8 md:pt-48 md:pb-24">
      {image && (
        <>
          <img
            src={image.src}
            alt={image.alt}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pitch to-pitch/50" />
        </>
      )}
      <div className="relative mx-auto max-w-7xl">
        {eyebrow && <p className="kicker">{eyebrow}</p>}
        <h1 className="mt-4 max-w-4xl text-[clamp(3rem,10vw,7rem)] text-balance">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg text-pretty text-bone/80">{lead}</p>}
      </div>
    </section>
  )
}
