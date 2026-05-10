import { Link, router, usePage } from '@inertiajs/react'
import type { ReactNode } from 'react'
import type { SharedProps } from '../site/types'

const NAV: { label: string; href: string }[] = [
  { label: 'Boshqaruv', href: '/admin' },
  { label: 'Mahsulotlar', href: '/admin/products' },
  { label: 'Hero slaydlar', href: '/admin/hero-slides' },
  { label: 'Sertifikatlar', href: '/admin/certificates' },
  { label: 'Videolar', href: '/admin/video-items' },
  { label: 'Sharhlar', href: '/admin/reviews' },
  { label: 'FAQ', href: '/admin/faq-items' },
  { label: 'Buyurtmalar', href: '/admin/orders' },
]

export default function AdminLayout({ children, title }: { children: ReactNode; title?: string }) {
  const { auth } = usePage<SharedProps>().props
  const path = typeof window !== 'undefined' ? window.location.pathname : ''

  function logout() {
    router.post('/logout')
  }

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <div className="admin-brand">
          <Link href="/" className="admin-brand-link">Actimed admin</Link>
        </div>
        <nav className="admin-nav">
          {NAV.map((n) => {
            const active = n.href === '/admin' ? path === '/admin' : path.startsWith(n.href)
            return (
              <Link key={n.href} href={n.href} className={`admin-nav-item${active ? ' active' : ''}`}>
                {n.label}
              </Link>
            )
          })}
        </nav>
        <div className="admin-user">
          <div className="admin-user-name">{auth.user?.name}</div>
          <button className="admin-logout" onClick={logout}>Chiqish</button>
        </div>
      </aside>
      <main className="admin-main">
        {title && <header className="admin-page-head"><h1>{title}</h1></header>}
        {children}
      </main>
    </div>
  )
}
