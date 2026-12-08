import { WHY_US } from '../../data/whyUs.js'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Icon from '../ui/Icon.jsx'

export default function WhyUs() {
  return (
    <Section tone="carbon">
      <SectionHeading eyebrow="Why Trysports" title="Built to run the whole event" />

      <div className="mt-14 grid gap-px bg-line sm:grid-cols-2">
        {WHY_US.map(({ title, icon, body }, i) => (
          <Reveal key={title} delay={(i % 2) * 80} className="bg-carbon p-8 sm:p-10">
            <Icon icon={icon} className="text-2xl text-volt" aria-hidden="true" />
            <h3 className="mt-5 text-3xl">{title}</h3>
            <p className="mt-3 text-mist">{body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
