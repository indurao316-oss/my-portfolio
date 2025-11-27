import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from '@/components/Hero'

describe('Hero Component', () => {
  it('renders the hero section with name', () => {
    render(<Hero />)
    expect(screen.getByText(/Indu Rao/i)).toBeDefined()
  })

  it('displays the correct title', () => {
    render(<Hero />)
    expect(screen.getByText(/Software Engineer/i)).toBeDefined()
  })

  it('renders action buttons', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: /View my projects/i })).toBeDefined()
    expect(screen.getByRole('link', { name: /Get in touch with me/i })).toBeDefined()
  })

  it('has resume download link', () => {
    render(<Hero />)
    const resumeLink = screen.getByRole('link', { name: /Download my resume/i })
    expect(resumeLink).toBeDefined()
    expect(resumeLink.getAttribute('href')).toBe('/resume.pdf')
  })
})
