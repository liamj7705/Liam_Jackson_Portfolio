import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import ProjectCard from './ProjectCard'
import type { Project } from '../api/api-projects'

const project: Project = {
  _id: 'abc123',
  title: 'Jacksons Painting',
  category: 'Client',
  description: 'Business website for a painting company.',
  tech: ['React', 'CSS'],
  liveUrl: 'https://jacksonspaint.com',
}

const renderCard = (props = {}) =>
  render(<MemoryRouter><ProjectCard project={project} {...props} /></MemoryRouter>)

describe('ProjectCard', () => {
  it('shows the title, category, description and tech', () => {
    renderCard()
    expect(screen.getByRole('heading', { name: 'Jacksons Painting' })).toBeInTheDocument()
    expect(screen.getByText('Client')).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('CSS')).toBeInTheDocument()
  })

  it('shows the first letter as a placeholder when there is no image', () => {
    renderCard()
    expect(screen.getByText('J')).toBeInTheDocument()
  })

  it('shows the live link but not a code link', () => {
    renderCard()
    expect(screen.getByText(/Live Site/)).toHaveAttribute('href', 'https://jacksonspaint.com')
    expect(screen.queryByText(/Code →/)).not.toBeInTheDocument()
  })

  it('hides admin buttons for normal visitors', () => {
    renderCard()
    expect(screen.queryByText('Edit')).not.toBeInTheDocument()
  })

  it('calls onDelete with the project id when an admin clicks Delete', async () => {
    const onDelete = vi.fn()
    renderCard({ isAdmin: true, onDelete })
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(onDelete).toHaveBeenCalledWith('abc123')
  })
})