
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import App from '../App.jsx'
import { BrowserRouter } from 'react-router-dom'

describe('App', () => {
  it('renders navbar and footer', () => {
    const { getByRole } = render(<BrowserRouter><App /></BrowserRouter>)
    expect(getByRole('banner')).toBeTruthy()
    expect(getByRole('contentinfo')).toBeTruthy()
  })
})
