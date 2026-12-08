import { describe, it, expect } from 'vitest'
import { screen, within } from '@testing-library/react'
import { renderWithRouter } from '../test/render.jsx'
import Home from './Home.jsx'
import { SPORTS, MORE_SPORTS } from '../data/sports.js'
import { STATS } from '../data/stats.js'

describe('Home', () => {
  it('has exactly one h1', () => {
    renderWithRouter(<Home />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('links the hero call to action to /contact', () => {
    renderWithRouter(<Home />)
    const links = screen.getAllByRole('link', { name: /plan your event/i })
    expect(links.length).toBeGreaterThan(0)
    links.forEach((a) => expect(a).toHaveAttribute('href', '/contact'))
  })

  it('shows every sport', () => {
    const { container } = renderWithRouter(<Home />)
    const grid = container.querySelector('#sports')
    SPORTS.forEach(({ name }) => {
      expect(within(grid).getByRole('heading', { name })).toBeInTheDocument()
    })
    // Visible to assistive tech too, not only inside the aria-hidden marquee.
    MORE_SPORTS.forEach((name) => {
      expect(within(grid).getByText(name)).toBeInTheDocument()
    })
  })

  it('shows every stat label', () => {
    renderWithRouter(<Home />)
    STATS.forEach(({ label }) => expect(screen.getByText(label)).toBeInTheDocument())
  })

  it('gives every image alt text', () => {
    const { container } = renderWithRouter(<Home />)
    container.querySelectorAll('img').forEach((img) => {
      expect(img.getAttribute('alt')?.trim().length).toBeGreaterThan(0)
    })
  })
})
