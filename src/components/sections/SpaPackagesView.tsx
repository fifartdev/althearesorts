import React from 'react'
import Image from 'next/image'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { GoldLine } from '@/components/ui/GoldLine'
import { Rich } from '@/lib/wp/Rich'
import { splitLines, tr } from '@/lib/wp/text'
import type { Item, Locale } from '@/lib/wp/schema-types'

type Props = {
  locale: Locale
  label: string
  heading: string
  ariaLabel: string
  /** Central booking link, used when a package has none of its own. */
  bookingUrl: string
  packages: Item<'althea_spa_package'>[]
}

/** "Spa packages" section of the Spa page: one block per package, laid out like an offer. */
export function SpaPackagesView({ locale, label, heading, ariaLabel, bookingUrl, packages }: Props) {
  if (packages.length === 0) return null
  return (
    <section className="section-padding bg-[#faf8f4]" aria-label={ariaLabel}>
      <div className="container-luxury">
        <ScrollReveal>
          <SectionLabel className="mb-6">{label}</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={80}>
          <h2 className="text-display-md text-[#102027] mb-16">
            <Rich html={heading} classes={{ em: 'italic font-light text-[#102027]/60' }} />
          </h2>
        </ScrollReveal>

        <div className="flex flex-col gap-24">
          {packages.map((pkg, i) => {
            const f = pkg.fields
            const t = (field: { en: string; el?: string }) => tr(field, locale)
            const includes = splitLines(t(f.includes))
            const options = splitLines(t(f.options ?? { en: '' })).map((line) => {
              const at = line.indexOf('|')
              return at < 0 ? { heading: '', text: line } : { heading: line.slice(0, at).trim(), text: line.slice(at + 1).trim() }
            })
            const imageFirst = i % 2 === 1
            return (
              <div key={pkg.slug} className={`grid grid-cols-1 gap-16 items-center ${pkg.image ? 'lg:grid-cols-2' : ''}`}>
                <div className={imageFirst ? 'lg:order-2' : undefined}>
                  <ScrollReveal>
                    <h3 className="text-display-sm text-[#102027] mb-6">
                      <Rich html={t(f.title) || pkg.title} classes={{ em: 'italic font-light text-[#102027]/60' }} />
                    </h3>
                  </ScrollReveal>
                  <ScrollReveal delay={80}>
                    <GoldLine className="mb-8" />
                  </ScrollReveal>
                  <ScrollReveal delay={120}>
                    {t(f.body) && <p className="text-body-refined mb-8 whitespace-pre-line">{t(f.body)}</p>}
                    {options.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                        {options.map((o, k) => (
                          <div key={k} data-stay-option className="border border-[#e8e4dd] bg-white p-6">
                            {o.heading && <h4 className="text-label-upper text-[#ad8b27] mb-3">{o.heading}</h4>}
                            <p className="text-sm font-light text-[#102027] leading-relaxed">{o.text}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    {includes.length > 0 && (
                      <div className="mb-10">
                        {t(f.includes_label) && <span className="text-label-upper text-[#ad8b27] block mb-4">{t(f.includes_label)}</span>}
                        <ul className="flex flex-col gap-3">
                          {includes.map((item) => (
                            <li key={item} className="flex gap-3 text-sm font-light text-[#102027] leading-relaxed">
                              <span className="text-[#ad8b27] shrink-0" aria-hidden="true">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <a
                      href={f.booking_url || bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-11 px-8 inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.2em] bg-[#ad8b27] text-white border border-[#ad8b27] hover:bg-transparent hover:text-[#ad8b27] transition-all duration-500"
                    >
                      {t(f.cta_label)}
                      <svg width="16" height="6" viewBox="0 0 16 6" fill="none" aria-hidden="true">
                        <path d="M0 3h14M10 1l3 2-3 2" stroke="currentColor" strokeWidth="0.75" />
                      </svg>
                    </a>
                    {(t(f.note_title) || t(f.note_text)) && (
                      <div className="mt-10 pt-6 border-t border-[#e8e4dd]">
                        {t(f.note_title) && <p className="text-sm font-medium text-[#102027] mb-1">{t(f.note_title)}</p>}
                        {t(f.note_text) && <p className="text-sm font-light text-[#6b6b6b] leading-relaxed whitespace-pre-line">{t(f.note_text)}</p>}
                      </div>
                    )}
                  </ScrollReveal>
                </div>
                {pkg.image && (
                  <ScrollReveal variant="image" delay={100} className={`aspect-[4/5] w-full relative overflow-hidden ${imageFirst ? 'lg:order-1' : ''}`}>
                    <Image src={pkg.image.url} alt={t(f.image_alt)} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                  </ScrollReveal>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
