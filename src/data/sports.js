import {
  faFutbol,
  faPersonRunning,
  faPersonBiking,
  faPersonSwimming,
  faBasketball,
  faStopwatch,
} from '@fortawesome/free-solid-svg-icons'
import { unsplash } from './images.js'

// TODO(client): confirm which sports Trysports actually delivers.
export const SPORTS = [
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
    blurb: 'Closed-route races and rides through the hills of Coorg.',
    image: { src: unsplash('1517649763962-0c623066013b', 900), alt: 'A pack of cyclists racing along a country road' },
  },
  {
    name: 'Swimming',
    icon: faPersonSwimming,
    blurb: 'Pool meets with lane management, officials and results.',
    image: { src: unsplash('1530549387789-4c1017266635', 900), alt: 'A swimmer mid butterfly stroke in a lit pool' },
  },
  {
    name: 'Basketball',
    icon: faBasketball,
    blurb: 'Three-on-three streetball and full-court tournaments.',
    image: { src: unsplash('1546519638-68e109498ffc', 900), alt: 'A basketball dropping through a hoop in a dark arena' },
  },
  {
    name: 'Athletics',
    icon: faStopwatch,
    blurb: 'Track and field meets with certified timing and officiating.',
    image: { src: unsplash('1461896836934-ffe607ba8211', 900), alt: 'A sprinter set in the starting blocks on a red track' },
  },
]

// TODO(client): sports without a photo yet; shown in the marquee only.
export const MORE_SPORTS = ['Cricket', 'Kabaddi', 'Volleyball', 'Badminton']
