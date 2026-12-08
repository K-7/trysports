import Seo from '../components/ui/Seo.jsx'
import { organizationJsonLd } from '../data/seo.js'
import Hero from '../components/home/Hero.jsx'
import SportsMarquee from '../components/home/SportsMarquee.jsx'
import StatsBand from '../components/home/StatsBand.jsx'
import SportsGrid from '../components/home/SportsGrid.jsx'
import WhyUs from '../components/home/WhyUs.jsx'
import CtaBand from '../components/home/CtaBand.jsx'

export default function Home() {
  return (
    <>
      <Seo path="/" jsonLd={organizationJsonLd()} />
      <Hero />
      <SportsMarquee />
      <StatsBand />
      <SportsGrid />
      <WhyUs />
      <CtaBand />
    </>
  )
}
