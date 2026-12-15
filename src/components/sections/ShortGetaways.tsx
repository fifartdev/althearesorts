import React from 'react'
import { getPage, getSettings } from '@/lib/wp/api'
import { getLabels } from '@/lib/wp/site'
import { ShortGetawaysView } from './ShortGetawaysView'
import type { Locale } from '@/lib/wp/schema-types'

/** Seasonal "Short Getaways" section (Homepage → Short Getaways); nothing when switched off. */
export async function ShortGetaways({ locale = 'en' }: { locale?: Locale }) {
  const [home, settings, labels] = await Promise.all([getPage('home'), getSettings(), getLabels('home', locale)])
  return <ShortGetawaysView locale={locale} c={home.getaways} ariaLabel={labels.getaways} bookingUrl={settings.booking_url} />
}
