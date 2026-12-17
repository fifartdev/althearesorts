import React from 'react'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { GoldLine } from '@/components/ui/GoldLine'
import { Rich } from '@/lib/wp/Rich'

/** Short note for guests staying elsewhere, shown right above the spa menu. Hidden when empty. */
export function SpaVisitorsView({ heading, body }: { heading: string; body: string }) {
  if (!heading && !body) return null
  return (
    <section className="py-16 lg:py-20 bg-[#faf8f4]">
      <div className="container-luxury max-w-3xl text-center">
        {heading && (
          <ScrollReveal>
            <h2 className="text-display-sm text-[#102027] mb-6">
              <Rich html={heading} classes={{ em: 'italic font-light' }} />
            </h2>
            <GoldLine className="mx-auto mb-6" />
          </ScrollReveal>
        )}
        {body && (
          <ScrollReveal delay={100}>
            <p className="text-body-refined">
              <Rich html={body} />
            </p>
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}
