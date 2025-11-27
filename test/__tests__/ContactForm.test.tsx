import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ContactForm from '@/components/ContactForm'

describe('ContactForm Component', () => {
  beforeEach(() => {
    global.fetch = vi.fn()
  })

  it('renders all form fields', () => {
    render(<ContactForm />)
    
    expect(screen.getByLabelText(/Name/i)).toBeDefined()
    expect(screen.getByLabelText(/Email/i)).toBeDefined()
    expect(screen.getByLabelText(/Subject/i)).toBeDefined()
    expect(screen.getByLabelText(/Message/i)).toBeDefined()
  })

  it('shows validation errors for empty fields', async () => {
    render(<ContactForm />)
    
    const submitButton = screen.getByRole('button', { name: /Send Message/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/Name is required/i)).toBeDefined()
      expect(screen.getByText(/Email is required/i)).toBeDefined()
    })
  })

  it('validates email format', async () => {
    render(<ContactForm />)
    
    const emailInput = screen.getByLabelText(/Email/i)
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } })
    
    const submitButton = screen.getByRole('button', { name: /Send Message/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/Please enter a valid email address/i)).toBeDefined()
    })
  })

  it('requires minimum message length', async () => {
    render(<ContactForm />)
    
    const messageInput = screen.getByLabelText(/Message/i)
    fireEvent.change(messageInput, { target: { value: 'Short' } })
    
    const submitButton = screen.getByRole('button', { name: /Send Message/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/Message must be at least 10 characters/i)).toBeDefined()
    })
  })
})
