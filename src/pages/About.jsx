import Seo from '../components/ui/Seo.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Section from '../components/ui/Section.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import CtaBand from '../components/home/CtaBand.jsx'
import Icon from '../components/ui/Icon.jsx'
import { STORY, VALUES } from '../data/about.js'
import { ABOUT } from '../data/images.js'
import { ADDRESS_LINE } from '../data/site.js'

export default function About() {
  return (
    <>
      <Seo path="/about" />
      <PageHero
        eyebrow="About Trysports"
        title="Sport is our business. Your event is our game."
        lead="A multisports event management company from the hills of Coorg."
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <img
              src={ABOUT.src}
              alt={ABOUT.alt}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Our story" title="Professional events, local roots" />
            <div className="mt-8 space-y-5 text-lg text-mist">
              {STORY.map((p) => (
                <Reveal as="p" key={p}>
                  {p}
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8 flex items-center gap-3 text-bone">
              <Icon name="location" className="text-volt" aria-hidden="true" />
              <span>Based in {ADDRESS_LINE}</span>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="carbon">
        <SectionHeading eyebrow="What we stand for" title="Our values" />
        <div className="mt-14 grid gap-px bg-line md:grid-cols-3">
          {VALUES.map(({ title, body }, i) => (
            <Reveal key={title} delay={i * 80} className="bg-carbon p-8 sm:p-10">
              <span className="font-display text-5xl font-extrabold text-volt">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-3xl">{title}</h3>
              <p className="mt-3 text-mist">{body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
