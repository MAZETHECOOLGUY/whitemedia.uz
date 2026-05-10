import { Head, Link, usePage } from '@inertiajs/react'
import Certs from '../Components/Certs'
import SiteLayout from '../Layouts/SiteLayout'
import { useOrder } from '../site/order-context'
import { resolveImage } from '../site/resolve-image'
import type { ProductsPageProps } from '../site/types'

const slugClass: Record<string, string> = {
  'fito-diabetic': 'fam-balance',
  'actimed-kids': 'fam-kids',
  'collagen-neo': 'fam-teen',
}

function ProductsPage() {
  const { products } = usePage<ProductsPageProps>().props
  const { openModal } = useOrder()

  return (
    <main className="page">
      <Head title="Mahsulotlarimiz" />
      <div className="crumbs"><Link href="/">Bosh sahifa</Link> · Mahsulotlarimiz</div>
      <header className="page-head">
        <span className="kicker">Mahsulotlarimiz</span>
        <h1>Butun oilangiz uchun <span className="hl-mint">tabiiy g'amxo'rlik</span>.</h1>
        <p>Har bir mahsulot xalqaro standartlar asosida sertifikatlangan va pediatr-nutritsiologlar tomonidan tasdiqlangan.</p>
      </header>
      <div className="products-grid">
        {products.map((p) => (
          <article key={p.id} className={`fam-card ${slugClass[p.slug] ?? ''}`}>
            {p.tag && (
              <div className="fam-tag" style={{ background: p.tag_bg ?? undefined, color: p.tag_color ?? undefined }}>
                {p.tag}
              </div>
            )}
            {p.image && <img src={resolveImage(p.image) ?? ''} alt={p.name} />}
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 'auto', flexWrap: 'wrap' }}>
              <Link href={`/mahsulot/${p.slug}`} className="fam-link" style={{ color: p.link_color ?? undefined }}>
                Batafsil →
              </Link>
              <button
                className="btn btn-primary"
                style={{ padding: '10px 18px', fontSize: '.92rem' }}
                onClick={() => openModal(p.name)}
              >
                Buyurtma berish
              </button>
            </div>
          </article>
        ))}
      </div>
      <Certs />
    </main>
  )
}

ProductsPage.layout = (page: React.ReactNode) => <SiteLayout>{page}</SiteLayout>

export default ProductsPage
