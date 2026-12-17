import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Footer from './Footer'

describe('Footer', () => {
  it('renders all page links and the copyright', () => {
    render(<MemoryRouter><Footer /></MemoryRouter>)
    for (const label of ['Home', 'About', 'Projects', 'Education', 'Services', 'Contact']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByText(/Liam Jackson. All rights reserved/)).toBeInTheDocument()
  })
})