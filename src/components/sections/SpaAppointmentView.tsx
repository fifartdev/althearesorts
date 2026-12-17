import React from 'react'

/** Anchor of the "Treatments & Pricing" (spa menu) section on /spa and /el/spa. */
export const SPA_MENU_ID = 'spa-menu'

/** mailto: link with a subject and a prefilled body (line breaks as CRLF, as RFC 6068 asks). */
export function spaMailto(email: string, subject: string, body: string): string {
  const q: string[] = []
  if (subject) q.push(`subject=${encodeURIComponent(subject)}`)
  if (body) q.push(`body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`)
  return `mailto:${email}${q.length ? `?${q.join('&')}` : ''}`
}

/** tel: link from a display number such as "+30 27430 24063". */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

const BTN = `inline-flex items-center justify-center h-11 px-10 text-xs uppercase tracking-[0.2em] border border-[#ad8b27] transition-all duration-500`

export function SpaAppointmentView(p: {
  requestLabel: string
  email: string
  subject: string
  body: string
  callLabel: string
  phone: string
  note: string
}) {
  const showRequest = Boolean(p.email && p.requestLabel)
  const showCall = Boolean(p.phone && p.callLabel)
  if (!showRequest && !showCall && !p.note) return null

  return (
    <div className="mt-16 flex flex-col items-center text-center gap-6">
      {(showRequest || showCall) && (
        <div className="flex flex-wrap justify-center gap-4">
          {showRequest && (
            <a href={spaMailto(p.email, p.subject, p.body)} className={`${BTN} bg-[#ad8b27] text-white hover:bg-transparent hover:text-[#ad8b27]`}>
              {p.requestLabel}
            </a>
          )}
          {showCall && (
            <a href={telHref(p.phone)} className={`${BTN} text-[#ad8b27] hover:bg-[#ad8b27] hover:text-white`}>
              {p.callLabel}
            </a>
          )}
        </div>
      )}
      {p.note && <p className="text-sm font-light text-[#6b6b6b] max-w-xl">{p.note}</p>}
    </div>
  )
}
