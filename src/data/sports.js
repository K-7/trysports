import {
  faFutbol,
  faPersonRunning,
  faPersonBiking,
  faHockeyPuck,
  faTableTennisPaddleBall,
  faStopwatch,
} from '@fortawesome/free-solid-svg-icons'
import { unsplash } from './images.js'

// TODO(client): confirm which sports Trysports actually delivers.
export const SPORTS = [
  {
    name: 'Hockey',
    icon: faHockeyPuck,
    blurb: 'Turf tournaments and club leagues with umpires, fixtures and results.',
    image: { src: unsplash('1541983663620-7571a820610c', 900), alt: 'A hockey player in red winding up to strike the ball on a turf pitch' },
  },
  {
    name: 'Football',
    icon: faFutbol,
    blurb: 'Knockouts, leagues and school cups, from five-a-side to full pitch.',
    image: { src: unsplash('1574629810360-7efbbe195018', 900), alt: 'A footballer about to strike a ball on a green pitch' },
  },
  {
    name: 'Marathon & Running',
    icon: faPersonRunning,
    blurb: 'Road runs and trail races with timing, marshals and hydration points.',
    image: { src: unsplash('1552674605-db6ffd4facb5', 900), alt: 'Three runners silhouetted against a bright sunset' },
  },
  {
    name: 'Cycling',
    icon: faPersonBiking,
    blurb: 'Closed-route races and rides along scenic hill roads.',
    image: { src: unsplash('1517649763962-0c623066013b', 900), alt: 'A pack of cyclists racing along a country road' },
  },
  {
    name: 'Badminton',
    icon: faTableTennisPaddleBall,
    blurb: 'Singles, doubles and club open tournaments with draws, umpires and scoring.',
    image: { src: unsplash('1722087642932-9b070e9a066e', 900), alt: 'A badminton player in red leaping high for a smash on an indoor court' },
  },
  {
    name: 'Athletics',
    icon: faStopwatch,
    blurb: 'Track and field meets with certified timing and officiating.',
    image: { src: unsplash('1461896836934-ffe607ba8211', 900), alt: 'A sprinter set in the starting blocks on a red track' },
  },
]

// TODO(client): sports without a photo yet; shown in the marquee only.
export const MORE_SPORTS = ['Cricket', 'Kabaddi', 'Volleyball']
