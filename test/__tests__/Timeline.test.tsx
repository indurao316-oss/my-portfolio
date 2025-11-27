import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Timeline from '@/components/Timeline'
import experienceData from '@/data/experience.json'

describe('Timeline Component', () => {
  it('renders all experience items', () => {
    render(<Timeline experiences={experienceData} />)
    
    experienceData.forEach((exp) => {
      expect(screen.getByText(exp.position)).toBeDefined()
      expect(screen.getByText(exp.company)).toBeDefined()
    })
  })

  it('displays technologies for each position', () => {
    render(<Timeline experiences={experienceData} />)
    
    expect(screen.getByText('PHP 8.2')).toBeDefined()
    expect(screen.getByText('WordPress 6.x')).toBeDefined()
  })
})
