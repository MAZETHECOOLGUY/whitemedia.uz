import { usePage } from '@inertiajs/react'
import { resolveImage } from '../site/resolve-image'
import type { ProductsPageProps } from '../site/types'

export default function Certs() {
  const { certificates } = usePage<ProductsPageProps>().props
  if (!certificates?.length) return null

  return (
    <section className="certs-compact" aria-label="Sertifikatlar">
      <div className="certs-compact-head">
        <span className="kicker">Litsenziyalar va sertifikatlar</span>
        <p>Xalqaro standartlar asosida tasdiqlangan. Faylga bosing — yangi oynada ochiladi.</p>
      </div>
      <div className="cert-chips">
        {certificates.map((c) => {
          const href = c.file ? resolveImage(c.file) : null
          const Inner = (
            <>
              <span className="cert-chip-mark">{c.mark}</span>
              <span className="cert-chip-text">
                <strong>{c.title}</strong>
                {c.subtitle && <small>{c.subtitle}</small>}
              </span>
              {href && <span className="cert-chip-arrow" aria-hidden="true">↗</span>}
            </>
          )
          return href ? (
            <a
              key={c.id}
              className="cert-chip cert-chip-link"
              href={href}
              target="_blank"
              rel="noreferrer"
              title={`${c.title} — ochish`}
            >
              {Inner}
            </a>
          ) : (
            <div key={c.id} className="cert-chip">{Inner}</div>
          )
        })}
      </div>
    </section>
  )
}
