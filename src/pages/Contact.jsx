import Seo from '../components/ui/Seo.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Section from '../components/ui/Section.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import EnquiryForm from '../components/contact/EnquiryForm.jsx'
import ContactDetails from '../components/contact/ContactDetails.jsx'

export default function Contact() {
  return (
    <>
      <Seo path="/contact" />
      <PageHero
        eyebrow="Contact"
        title="Plan your event"
        lead="Tell us about your tournament, marathon or sports day. We will get back to you with a plan."
      />

      <Section tone="carbon" className="!pt-16 md:!pt-20">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
          <Reveal>
            <EnquiryForm />
          </Reveal>
          <Reveal delay={100}>
            <ContactDetails />
          </Reveal>
        </div>
      </Section>
    </>
  )
}
