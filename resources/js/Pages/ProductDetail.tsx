import { Head, Link, usePage } from '@inertiajs/react'
import SiteLayout from '../Layouts/SiteLayout'
import { useOrder } from '../site/order-context'
import { resolveImage } from '../site/resolve-image'
import type { ProductDetailPageProps } from '../site/types'

function ProductDetailPage() {
  const { product } = usePage<ProductDetailPageProps>().props
  const { openModal } = useOrder()

  return (
    <main className="page">
      <Head title={`${product.name} — Actimed`} />
      <div className="crumbs">
        <Link href="/">Bosh sahifa</Link> · <Link href="/mahsulotlarimiz">Mahsulotlar</Link> · {product.name}
      </div>
      <div className="product-detail">
        <div className="pd-grid">
          <div className="pd-image">
            {product.image && <img src={resolveImage(product.image) ?? ''} alt={product.name} />}
          </div>
          <div className="pd-info">
            {product.tag && (
              <div className="fam-tag" style={{ background: product.tag_bg ?? undefined, color: product.tag_color ?? undefined }}>
                {product.tag}
              </div>
            )}
            <h1>{product.name}</h1>
            <p className="pd-lead">{product.long_description ?? product.description}</p>
            <div className="pd-cta">
              <button className="btn btn-primary" onClick={() => openModal(product.name)}>
                Buyurtma berish →
              </button>
            </div>

            {product.composition && product.composition.length > 0 && (
              <div className="pd-block">
                <h2>Tarkibi</h2>
                <div className="ing-table">
                  {product.composition.map((row, i) => (
                    <div className="ing-row" key={i}>
                      <span>{row.name}</span>
                      <span>{row.dose}</span>
                      {row.note && <small>{row.note}</small>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {product.usage && (
              <div className="pd-block">
                <h2>Qabul qilish tartibi</h2>
                <p>{product.usage}</p>
              </div>
            )}

            {product.warnings && (
              <div className="pd-block">
                <h2>Ogohlantirish</h2>
                <div className="pd-warning"><p>{product.warnings}</p></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

ProductDetailPage.layout = (page: React.ReactNode) => <SiteLayout>{page}</SiteLayout>

export default ProductDetailPage
