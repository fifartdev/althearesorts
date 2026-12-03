import React from 'react'
import { getItems, getPage, getSettings } from '@/lib/wp/api'
import { getLabels } from '@/lib/wp/site'
import { SpaPackagesView } from './SpaPackagesView'
import type { Locale } from '@/lib/wp/schema-types'

/** Spa packages (Althea → Spa packages), shown on the Spa page; nothing when none is published. */
export async function SpaPackages({ locale }: { locale: Locale }) {
  const [c, packages, settings, labels] = await Promise.all([
    getPage('spa'),
    getItems('althea_spa_package'),
    getSettings(),
    getLabels('pages', locale),
  ])
  return (
    <SpaPackagesView
      locale={locale}
      label={c.packages.label[locale] || c.packages.label.en}
      heading={c.packages.heading[locale] || c.packages.heading.en}
      ariaLabel={labels.spa_packages}
      bookingUrl={settings.booking_url}
      packages={packages}
    />
  )
}
