
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import Contact from '../routes/Contact.jsx'
import { BrowserRouter } from 'react-router-dom'

describe('Contact form', () => {
  it('client validation triggers errors', async () => {
    const { getByText } = render(<BrowserRouter><Contact /></BrowserRouter>)
    fireEvent.click(getByText(/Enviar|Send/i))
    expect(getByText(/Nombre demasiado corto|Name too short/i)).toBeTruthy()
  })
})
