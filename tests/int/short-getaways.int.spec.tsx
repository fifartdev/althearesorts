import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { HomePage } from '@/lib/wp/schema-types'

vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}))
vi.mock('@/components/animations/ScrollReveal', () => ({
  ScrollReveal: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

import { ShortGetawaysView } from '@/components/sections/ShortGetawaysView'

type G = HomePage['getaways']
const L = (en: string, el = '') => ({ en, el })
const base = (over: Partial<G> = {}): G => ({
  show: true,
  label: L('Winter 2026/27', 'Χειμώνας 2026/27'),
  heading: L('Short <em>Getaways</em>', 'Κοντινές <em>αποδράσεις</em>'),
  subheading: L('Winter stays close to two ski areas', 'Χειμερινή διαμονή'),
  paragraphs: L('First paragraph.\n\nSecond paragraph.', 'Πρώτη.\n\nΔεύτερη.'),
  image: null,
  image_alt: L('Main alt', 'Κύρια'),
  image2: null,
  image2_alt: L('Second alt', 'Δεύτερη'),
  show_button: true,
  cta: L('Book Now', 'Κράτηση'),
  cta_url: 'https://althearesort.reserve-online.net/',
  ...over,
})
const central = 'https://central.example/book'
const view = (c: G, locale: 'en' | 'el' = 'en') => render(<ShortGetawaysView locale={locale} c={c} ariaLabel="Short getaways" bookingUrl={central} />)
const IMG = { url: '/images/getaways/kalavryta.jpg' }

describe('ShortGetawaysView', () => {
  afterEach(cleanup)

  it('renders nothing when show is off', () => {
    const { container } = view(base({ show: false }))
    expect(container.firstChild).toBeNull()
  })

  it('renders label, heading, subheading and two paragraphs', () => {
    const { container } = view(base())
    expect(screen.getByText('Winter 2026/27')).toBeTruthy()
    expect(screen.getByText('Getaways').tagName).toBe('EM')
    expect(screen.getByText('Winter stays close to two ski areas')).toBeTruthy()
    expect(screen.getByText('First paragraph.')).toBeTruthy()
    expect(screen.getByText('Second paragraph.')).toBeTruthy()
    expect(container.querySelector('section')!.getAttribute('aria-label')).toBe('Short getaways')
  })

  it('button uses cta_url and opens in a new tab', () => {
    view(base())
    const a = screen.getByText('Book Now').closest('a')!
    expect(a.getAttribute('href')).toBe('https://althearesort.reserve-online.net/')
    expect(a.getAttribute('target')).toBe('_blank')
    expect(a.getAttribute('rel')).toBe('noopener noreferrer')
  })

  it('falls back to the central booking link when cta_url is empty', () => {
    view(base({ cta_url: '' }))
    expect(screen.getByText('Book Now').closest('a')!.getAttribute('href')).toBe(central)
  })

  it('hides the button when show_button is off', () => {
    const { container } = view(base({ show_button: false }))
    expect(container.querySelector('a')).toBeNull()
  })

  it('hides the button when the cta label is empty', () => {
    const { container } = view(base({ cta: L('') }))
    expect(container.querySelector('a')).toBeNull()
  })

  it('uses English when Greek fields are empty', () => {
    view(base({ subheading: L('English subtitle', ''), cta: L('Book Now', '') }), 'el')
    expect(screen.getByText('English subtitle')).toBeTruthy()
    expect(screen.getByText('Book Now')).toBeTruthy()
    expect(screen.getByText('Χειμώνας 2026/27')).toBeTruthy()
  })

  it('no image → no <img>', () => {
    const { container } = view(base())
    expect(container.querySelectorAll('img')).toHaveLength(0)
  })

  it('one image → one <img>', () => {
    const { container } = view(base({ image: IMG }))
    const imgs = container.querySelectorAll('img')
    expect(imgs).toHaveLength(1)
    expect(imgs[0].getAttribute('alt')).toBe('Main alt')
  })

  it('two images → two <img>', () => {
    const { container } = view(base({ image: IMG, image2: { url: '/images/getaways/trikala.jpg' } }))
    expect(container.querySelectorAll('img')).toHaveLength(2)
  })

  it('only image2 → one <img>', () => {
    const { container } = view(base({ image2: { url: '/images/getaways/trikala.jpg' } }))
    const imgs = container.querySelectorAll('img')
    expect(imgs).toHaveLength(1)
    expect(imgs[0].getAttribute('alt')).toBe('Second alt')
  })
})
