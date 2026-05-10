import { Link, usePage } from '@inertiajs/react'
import { useOrder } from '../site/order-context'
import { resolveImage } from '../site/resolve-image'
import type { HomePageProps } from '../site/types'

const slugClass: Record<string, string> = {
  'fito-diabetic': 'fam-balance',
  'actimed-kids': 'fam-kids',
  'collagen-neo': 'fam-teen',
}

export default function ProductFamily() {
  const { products } = usePage<HomePageProps>().props
  const { openModal } = useOrder()

  if (!products.length) return null

  return (
    <section className="family" id="products">
      <div className="section-head">
        <span className="kicker">Mahsulotlarimiz</span>
        <h2>Butun oilangiz uchun <span className="hl-mint">tabiiy g'amxo'rlik</span>.</h2>
      </div>
      <div className="family-grid">
        {products.slice(0, 3).map((p) => (
          <article key={p.id} className={`fam-card ${slugClass[p.slug] ?? ''}`}>
            {p.tag && (
              <div className="fam-tag" style={{ background: p.tag_bg ?? undefined, color: p.tag_color ?? undefined }}>
                {p.tag}
              </div>
            )}
            {p.image && <img src={resolveImage(p.image) ?? ''} alt={p.name} />}
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap', marginTop: 'auto' }}>
              <Link href={`/mahsulot/${p.slug}`} className="fam-link" style={{ color: p.link_color ?? undefined }}>
                Batafsil →
              </Link>
              <button
                className="btn btn-primary"
                style={{ padding: '10px 18px', fontSize: '.9rem' }}
                onClick={() => openModal(p.name)}
              >
                Buyurtma berish
              </button>
            </div>
          </article>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <Link href="/mahsulotlarimiz" className="btn btn-ghost">Barcha mahsulotlar →</Link>
      </div>
    </section>
  )
}
