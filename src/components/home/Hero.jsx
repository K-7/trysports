import { HERO } from '../../data/images.js'
import { TAGLINE } from '../../data/site.js'
import Button from '../ui/Button.jsx'

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden px-6 pt-32 pb-16 sm:px-8 md:pb-24">
      <img
        src={HERO.src}
        alt={HERO.alt}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-pitch via-pitch/60 to-pitch/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-pitch/70 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl">
        <p className="kicker">{TAGLINE} &middot; Coorg</p>
        <h1 className="mt-5 max-w-5xl text-[clamp(3rem,12vw,9rem)] text-balance">
          Where every event <span className="text-volt">becomes a game&nbsp;day</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-pretty text-bone/80">
          Trysports plans and runs tournaments, leagues, marathons and sports days across Coorg and
          Karnataka, from the first fixture to the final whistle.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button to="/contact" arrow>
            Plan your event
          </Button>
          <Button href="#sports" variant="ghost">
            Our sports
          </Button>
        </div>
      </div>
    </section>
  )
}
