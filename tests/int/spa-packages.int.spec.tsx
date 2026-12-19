import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Item } from '@/lib/wp/schema-types'

vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}))
vi.mock('@/components/animations/ScrollReveal', () => ({
  ScrollReveal: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

import { SpaPackagesView } from '@/components/sections/SpaPackagesView'

const L = (en: string, el = '') => ({ en, el })
const pkg = (over: Partial<Item<'althea_spa_package'>['fields']> = {}, image: Item<'althea_spa_package'>['image'] = { url: '/images/spa/indoor-pool.jpg' }): Item<'althea_spa_package'> => ({
  slug: 'weekend-spa-getaway',
  title: 'Althea Weekend Spa Getaway',
  excerpt: '',
  menuOrder: 0,
  image,
  terms: {} as Item<'althea_spa_package'>['terms'],
  fields: {
    title: L('Althea Weekend Spa Getaway', 'Althea Weekend Spa Getaway'),
    body: L('Treat yourself or the ones you love.', 'Κάντε ένα δώρο στον εαυτό σας.'),
    includes_label: L('The package includes', 'Το πακέτο περιλαμβάνει'),
    includes: L('Detox herbal beverage\nOne 45-minute relaxing massage\nSauna\n15% F&B\nUpgrade\nLate check-out at 14:00', 'Αφέψημα\nΜασάζ\nΣάουνα\n15%\nΑναβάθμιση\nLate check-out'),
    options: L(''),
    note_title: L(''),
    note_text: L(''),
    cta_label: L('Book Now', 'Κράτηση'),
    booking_url: '',
    image_alt: L('Ocean Spa', 'Ocean Spa'),
    ...over,
  },
})
const props = { locale: 'en' as const, label: 'Spa Packages', heading: 'Ocean Spa <em>Packages</em>', ariaLabel: 'Spa packages', bookingUrl: 'https://althearesort.reserve-online.net' }

describe('SpaPackagesView', () => {
  afterEach(cleanup)

  it('renders title, intro, includes list and Book Now with the package link', () => {
    render(<SpaPackagesView {...props} packages={[pkg({ booking_url: 'https://x.example/spa' })]} />)
    expect(screen.getByText('Althea Weekend Spa Getaway')).toBeTruthy()
    expect(screen.getByText('Treat yourself or the ones you love.')).toBeTruthy()
    expect(screen.getAllByRole('listitem')).toHaveLength(6)
    const book = screen.getByText('Book Now').closest('a')!
    expect(book.getAttribute('href')).toBe('https://x.example/spa')
    expect(book.getAttribute('target')).toBe('_blank')
  })

  it('falls back to the central booking link', () => {
    render(<SpaPackagesView {...props} packages={[pkg()]} />)
    expect(screen.getByText('Book Now').closest('a')!.getAttribute('href')).toBe(props.bookingUrl)
  })

  it('uses English when a Greek field is empty', () => {
    render(<SpaPackagesView {...props} locale="el" packages={[pkg({ body: L('Treat yourself or the ones you love.', '') })]} />)
    expect(screen.getByText('Treat yourself or the ones you love.')).toBeTruthy()
    expect(screen.getByText('Κράτηση')).toBeTruthy()
  })

  it('omits the list when includes is empty', () => {
    const { container } = render(<SpaPackagesView {...props} packages={[pkg({ includes: L('') })]} />)
    expect(container.querySelector('ul')).toBeNull()
    expect(screen.queryByText('The package includes')).toBeNull()
  })

  it('renders nothing when there are no packages', () => {
    const { container } = render(<SpaPackagesView {...props} packages={[]} />)
    expect(container.firstChild).toBeNull()
  })

  it('decodes &amp; in the title', () => {
    render(<SpaPackagesView {...props} packages={[pkg({ title: L('Weekend &amp; Spa') })]} />)
    expect(screen.getByText('Weekend & Spa')).toBeTruthy()
  })

  it('renders without an image', () => {
    const { container } = render(<SpaPackagesView {...props} packages={[pkg({}, null)]} />)
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByText('Book Now')).toBeTruthy()
  })

  it('shows the note when set', () => {
    render(<SpaPackagesView {...props} packages={[pkg({ note_title: L('Stay Longer, Enjoy More!'), note_text: L('Up to 30% off.') })]} />)
    expect(screen.getByText('Stay Longer, Enjoy More!')).toBeTruthy()
    expect(screen.getByText('Up to 30% off.')).toBeTruthy()
  })

  it('renders stay options as blocks with a heading and text, before the included list', () => {
    const { container } = render(<SpaPackagesView {...props} packages={[pkg({ options: L('One-night stay | One 30-minute therapy per person\nTwo-night stay | One 45-minute massage per person') })]} />)
    const blocks = container.querySelectorAll('[data-stay-option]')
    expect(blocks.length).toBe(2)
    expect(blocks[0].querySelector('h4')?.textContent).toBe('One-night stay')
    expect(blocks[0].textContent).toContain('One 30-minute therapy per person')
    expect(blocks[1].querySelector('h4')?.textContent).toBe('Two-night stay')
    const list = container.querySelector('ul')!
    expect(blocks[1].compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('renders an option line without "|" as text only', () => {
    const { container } = render(<SpaPackagesView {...props} packages={[pkg({ options: L('Any stay length welcome') })]} />)
    const block = container.querySelector('[data-stay-option]')!
    expect(block.querySelector('h4')).toBeNull()
    expect(block.textContent).toBe('Any stay length welcome')
  })

  it('shows no option blocks when options is empty', () => {
    const { container } = render(<SpaPackagesView {...props} packages={[pkg()]} />)
    expect(container.querySelectorAll('[data-stay-option]').length).toBe(0)
  })
})
