import React from 'react'
import Image from 'next/image'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { GoldLine } from '@/components/ui/GoldLine'
import { Rich } from '@/lib/wp/Rich'
import { splitParagraphs, tr } from '@/lib/wp/text'
import type { HomePage, Locale } from '@/lib/wp/schema-types'

type Props = {
  locale: Locale
  c: HomePage['getaways']
  ariaLabel: string
  /** Central booking link, used when the section has no button link of its own. */
  bookingUrl: string
}

/**
 * Seasonal "Short Getaways" section of the homepage (Homepage → Short Getaways in WordPress).
 * Hidden unless "Show this section" is ticked. With two images it uses the About section's
 * arrangement: a tall image beside a smaller square one set lower.
 */
export function ShortGetawaysView({ locale, c, ariaLabel, bookingUrl }: Props) {
  if (!c.show) return null
  const t = (field: { en: string; el?: string }) => tr(field, locale)
  const paragraphs = splitParagraphs(t(c.paragraphs))
  const images = [
    { media: c.image, alt: t(c.image_alt) },
    { media: c.image2, alt: t(c.image2_alt) },
  ].filter((i) => i.media?.url)
  const cta = t(c.cta)
  const hasImages = images.length > 0

  const text = (
    <>
      {t(c.label) && (
        <ScrollReveal>
          <SectionLabel className={`mb-8 ${hasImages ? '' : 'justify-center'}`}>{t(c.label)}</SectionLabel>
        </ScrollReveal>
      )}
      <ScrollReveal delay={100}>
        <h2 className="text-display-lg text-[#102027] mb-6">
          <Rich html={t(c.heading)} classes={{ em: 'italic font-light' }} />
        </h2>
      </ScrollReveal>
      {t(c.subheading) && (
        <ScrollReveal delay={150}>
          <p className="font-editorial text-xl font-light text-[#102027]/80 leading-snug mb-8">{t(c.subheading)}</p>
        </ScrollReveal>
      )}
      <ScrollReveal delay={200}>
        <GoldLine className={`mb-8 ${hasImages ? '' : 'mx-auto'}`} />
      </ScrollReveal>
      <ScrollReveal delay={300}>
        {paragraphs.map((p, i) => (
          <p key={i} className={`text-body-refined leading-relaxed ${i === paragraphs.length - 1 ? 'mb-10' : 'mb-6'}`}>
            <Rich html={p} />
          </p>
        ))}
      </ScrollReveal>
      {c.show_button && cta && (
        <ScrollReveal delay={400}>
          <a
            href={c.cta_url || bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-8 inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.2em] bg-[#ad8b27] text-white border border-[#ad8b27] hover:bg-transparent hover:text-[#ad8b27] transition-all duration-500"
          >
            {cta}
            <svg width="16" height="6" viewBox="0 0 16 6" fill="none" aria-hidden="true">
              <path d="M0 3h14M10 1l3 2-3 2" stroke="currentColor" strokeWidth="0.75" />
            </svg>
          </a>
        </ScrollReveal>
      )}
    </>
  )

  return (
    <section className="section-padding bg-[#faf8f4]" aria-label={ariaLabel}>
      <div className="container-luxury">
        {!hasImages ? (
          <div className="max-w-3xl mx-auto text-center">{text}</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5">{text}</div>
            {images.length === 1 ? (
              <ScrollReveal variant="image" className="lg:col-span-7 aspect-[4/5] lg:aspect-[5/4] relative overflow-hidden">
                <Image src={images[0].media!.url} alt={images[0].alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 58vw" />
              </ScrollReveal>
            ) : (
              <div className="lg:col-span-7 grid grid-cols-2 gap-4 lg:gap-6">
                <ScrollReveal variant="image" className="col-span-1 aspect-[3/4] relative overflow-hidden">
                  <Image src={images[0].media!.url} alt={images[0].alt} fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
                </ScrollReveal>
                <div className="col-span-1 pt-12">
                  <ScrollReveal variant="image" className="aspect-square relative overflow-hidden">
                    <Image src={images[1].media!.url} alt={images[1].alt} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                  </ScrollReveal>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
