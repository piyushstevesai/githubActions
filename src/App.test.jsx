import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

describe('App', () => {
  it('renders the author heading', () => {
    render(<App />)
    const heading = screen.getByRole('heading', {
      level: 1,
      name: 'Piyush Ramawat',
    })
    expect(heading).toBeInTheDocument()
  })

  it('renders the project subtitle heading', () => {
    render(<App />)
    const subheading = screen.getByRole('heading', {
      level: 2,
      name: 'React Github Actions',
    })
    expect(subheading).toBeInTheDocument()
  })
})

