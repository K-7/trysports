import Reveal from './Reveal.jsx'

/** Kicker, display heading and optional lead paragraph. */
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  as: Tag = 'h2',
  className = '',
}) {
  const centred = align === 'center'

  return (
    <Reveal className={`${centred ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && <p className="kicker">{eyebrow}</p>}
      <Tag className="mt-4 text-[2.5rem] text-balance sm:text-5xl lg:text-6xl">{title}</Tag>
      {lead && <p className="mt-5 text-lg text-pretty text-mist">{lead}</p>}
    </Reveal>
  )
}
