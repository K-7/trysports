import { SPORTS, MORE_SPORTS } from '../../data/sports.js'
import Marquee from '../ui/Marquee.jsx'

const ITEMS = [...SPORTS.map((s) => s.name), ...MORE_SPORTS]

export default function SportsMarquee() {
  return (
    <div className="border-y border-line bg-volt py-5 text-pitch">
      <Marquee items={ITEMS} />
    </div>
  )
}
