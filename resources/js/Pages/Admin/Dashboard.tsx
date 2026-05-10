import { Head, Link } from '@inertiajs/react'
import AdminLayout from '../../Layouts/AdminLayout'

type Order = {
  id: number
  name: string
  phone: string
  product: string | null
  status: string
  created_at: string
}

type Stats = {
  orders_new: number
  orders_total: number
  products: number
  reviews: number
  faqs: number
  hero_slides: number
  certificates: number
  videos: number
}

function Dashboard({ stats, recent_orders }: { stats: Stats; recent_orders: Order[] }) {
  const cards: { label: string; num: number; href: string }[] = [
    { label: 'Yangi buyurtmalar', num: stats.orders_new, href: '/admin/orders?status=new' },
    { label: 'Jami buyurtmalar', num: stats.orders_total, href: '/admin/orders' },
    { label: 'Mahsulotlar', num: stats.products, href: '/admin/products' },
    { label: 'Hero slaydlar', num: stats.hero_slides, href: '/admin/hero-slides' },
    { label: 'Sharhlar', num: stats.reviews, href: '/admin/reviews' },
    { label: 'FAQ', num: stats.faqs, href: '/admin/faq-items' },
    { label: 'Sertifikatlar', num: stats.certificates, href: '/admin/certificates' },
    { label: 'Videolar', num: stats.videos, href: '/admin/video-items' },
  ]

  return (
    <>
      <Head title="Boshqaruv paneli" />
      <div className="admin-stats">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="admin-stat" style={{ textDecoration: 'none' }}>
            <div className="admin-stat-num">{c.num}</div>
            <div className="admin-stat-label">{c.label}</div>
          </Link>
        ))}
      </div>

      <section>
        <h2 style={{ fontFamily: 'Fraunces,serif', fontSize: '1.2rem', marginBottom: 12 }}>Oxirgi buyurtmalar</h2>
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Sana</th>
                <th>Ism</th>
                <th>Telefon</th>
                <th>Mahsulot</th>
                <th>Holat</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {recent_orders.length === 0 && <tr><td colSpan={6} className="admin-empty">Hech narsa yo'q.</td></tr>}
              {recent_orders.map((o) => (
                <tr key={o.id}>
                  <td>{new Date(o.created_at).toLocaleString('uz-UZ')}</td>
                  <td>{o.name}</td>
                  <td>{o.phone}</td>
                  <td>{o.product ?? '—'}</td>
                  <td><span className={`admin-badge admin-badge-${o.status}`}>{o.status}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    <Link href={`/admin/orders/${o.id}/edit`} className="admin-link">Ko'rish</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}

Dashboard.layout = (page: React.ReactNode) => <AdminLayout title="Boshqaruv paneli">{page}</AdminLayout>

export default Dashboard
