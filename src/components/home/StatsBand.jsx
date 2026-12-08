import { STATS } from '../../data/stats.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function StatsBand() {
  return (
    <Section tone="carbon" className="!py-16 md:!py-20">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {STATS.map(({ value, label }, i) => (
          <Reveal key={label} delay={i * 80} className="border-l-2 border-volt pl-5">
            <dd className="font-display text-5xl leading-none font-extrabold text-bone sm:text-6xl">
              {value}
            </dd>
            <dt className="mt-3 text-sm tracking-wide text-mist uppercase">{label}</dt>
          </Reveal>
        ))}
      </dl>
    </Section>
  )
}
