import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/components/animations/ScrollReveal', () => ({
  ScrollReveal: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

import { SpaAppointmentView, spaMailto, telHref, SPA_MENU_ID } from '@/components/sections/SpaAppointmentView'
import { SpaVisitorsView } from '@/components/sections/SpaVisitorsView'

const appt = {
  requestLabel: 'Request a Spa Appointment',
  email: 'spa@althearesorts.com',
  subject: 'Ocean Spa Appointment Request',
  body: 'Full name:\nTreatment of interest:\nPreferred date and time:\nNumber of guests:\nContact phone number:',
  callLabel: 'Call Us',
  phone: '+30 27430 24063',
  note: 'Your appointment is confirmed once you hear back from our team.',
}

describe('spaMailto', () => {
  it('builds a mailto with encoded subject and CRLF line breaks in the body', () => {
    expect(spaMailto('spa@althearesorts.com', 'Αίτημα ραντεβού – Ocean Spa', 'Ονοματεπώνυμο:\nΤηλέφωνο:')).toBe(
      'mailto:spa@althearesorts.com?subject=' +
        encodeURIComponent('Αίτημα ραντεβού – Ocean Spa') +
        '&body=' +
        encodeURIComponent('Ονοματεπώνυμο:\r\nΤηλέφωνο:'),
    )
  })
  it('leaves out empty subject and body', () => {
    expect(spaMailto('spa@althearesorts.com', '', '')).toBe('mailto:spa@althearesorts.com')
  })
})

describe('telHref', () => {
  it('strips spaces and punctuation, keeps the leading +', () => {
    expect(telHref('+30 27430 24063')).toBe('tel:+302743024063')
  })
})

describe('SpaAppointmentView', () => {
  afterEach(cleanup)

  it('renders the request button as a prefilled mailto link', () => {
    render(<SpaAppointmentView {...appt} />)
    const a = screen.getByRole('link', { name: 'Request a Spa Appointment' })
    expect(a.getAttribute('href')).toBe(spaMailto(appt.email, appt.subject, appt.body))
  })

  it('renders the call button as a tel link', () => {
    render(<SpaAppointmentView {...appt} />)
    expect(screen.getByRole('link', { name: 'Call Us' }).getAttribute('href')).toBe('tel:+302743024063')
  })

  it('shows the confirmation note', () => {
    render(<SpaAppointmentView {...appt} />)
    expect(screen.getByText('Your appointment is confirmed once you hear back from our team.')).toBeTruthy()
  })

  it('hides the request button without an email and the call button without a phone', () => {
    render(<SpaAppointmentView {...appt} email="" phone="" />)
    expect(screen.queryByRole('link', { name: 'Request a Spa Appointment' })).toBeNull()
    expect(screen.queryByRole('link', { name: 'Call Us' })).toBeNull()
  })

  it('renders nothing when there is no button and no note', () => {
    const { container } = render(<SpaAppointmentView {...appt} email="" phone="" note="" />)
    expect(container.innerHTML).toBe('')
  })

  it('exports the treatments-menu anchor id', () => {
    expect(SPA_MENU_ID).toBe('spa-menu')
  })
})

describe('SpaVisitorsView', () => {
  afterEach(cleanup)

  it('renders the heading and text', () => {
    render(<SpaVisitorsView heading="A spa break after a day in Trikala Korinthias" body="Staying in Trikala Korinthias or heading back from Ziria?" />)
    expect(screen.getByRole('heading', { level: 2, name: 'A spa break after a day in Trikala Korinthias' })).toBeTruthy()
    expect(screen.getByText('Staying in Trikala Korinthias or heading back from Ziria?')).toBeTruthy()
  })

  it('renders nothing when heading and text are empty', () => {
    const { container } = render(<SpaVisitorsView heading="" body="" />)
    expect(container.innerHTML).toBe('')
  })
})
