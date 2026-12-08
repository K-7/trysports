import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithRouter } from '../test/render.jsx'
import About from './About.jsx'
import { STORY, VALUES } from '../data/about.js'

describe('About', () => {
  it('has exactly one h1', () => {
    renderWithRouter(<About />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('renders the story and every value', () => {
    renderWithRouter(<About />)
    STORY.forEach((p) => expect(screen.getByText(p)).toBeInTheDocument())
    VALUES.forEach(({ title }) =>
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument(),
    )
  })

  it('mentions Coorg and links to /contact', () => {
    const { container } = renderWithRouter(<About />)
    expect(container.textContent).toContain('Coorg')
    const links = screen.getAllByRole('link')
    expect(links.some((a) => a.getAttribute('href') === '/contact')).toBe(true)
  })

  it('gives every image alt text', () => {
    const { container } = renderWithRouter(<About />)
    container.querySelectorAll('img').forEach((img) => {
      expect(img.getAttribute('alt')?.trim().length).toBeGreaterThan(0)
    })
  })
})
