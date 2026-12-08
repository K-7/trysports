import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Reveal from './Reveal.jsx'

describe('Reveal', () => {
  it('is visible immediately when IntersectionObserver is unavailable', () => {
    expect(globalThis.IntersectionObserver).toBeUndefined()
    render(<Reveal data-testid="r">hello</Reveal>)
    expect(screen.getByTestId('r')).toHaveClass('is-visible')
  })
})
