import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'

export default function CtaBand() {
  return (
    <Section tone="volt">
      <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <h2 className="max-w-3xl text-5xl text-pitch text-balance sm:text-6xl lg:text-7xl">
          Got an event in mind? Let&rsquo;s make it happen.
        </h2>
        <Button to="/contact" variant="dark" arrow>
          Plan your event
        </Button>
      </Reveal>
    </Section>
  )
}
