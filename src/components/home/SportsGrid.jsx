import { SPORTS, MORE_SPORTS } from '../../data/sports.js'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Icon from '../ui/Icon.jsx'

export default function SportsGrid() {
  return (
    <Section id="sports">
      <SectionHeading
        eyebrow="What we run"
        title="One partner for every sport"
        lead="From a village five-a-side to a city marathon, we bring the same planning, officiating and polish."
      />

      <div className="mt-14 grid grid-cols-1 gap-4 min-[500px]:grid-cols-2 lg:grid-cols-3">
        {SPORTS.map(({ name, icon, blurb, image }, i) => (
          <Reveal key={name} delay={(i % 3) * 80}>
            <article className="group relative aspect-[4/5] overflow-hidden bg-carbon">
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pitch via-pitch/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <Icon icon={icon} className="text-xl text-volt" aria-hidden="true" />
                <h3 className="mt-3 text-3xl">{name}</h3>
                <p className="mt-2 text-sm text-bone/75">{blurb}</p>
                <span className="mt-4 block h-0.5 w-10 bg-volt transition-all duration-500 group-hover:w-full" />
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal as="p" className="mt-10 text-mist">
        <span className="kicker mr-3">Also</span>
        {MORE_SPORTS.map((name, i) => (
          <span key={name} className="text-bone">
            {name}
            {i < MORE_SPORTS.length - 1 && <span className="mx-2 text-volt">/</span>}
          </span>
        ))}
      </Reveal>
    </Section>
  )
}
