import { Link, usePage } from '@inertiajs/react'
import { useState } from 'react'
import { useOrder } from '../site/order-context'
import type { SharedProps } from '../site/types'
import Brand from './Brand'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { openModal } = useOrder()
  const { auth } = usePage<SharedProps>().props
  const close = () => setOpen(false)

  return (
    <header className="nav">
      <Link href="/" onClick={close} style={{ textDecoration: 'none' }}><Brand /></Link>
      <nav className={`nav-links${open ? ' open' : ''}`}>
        <Link href="/" onClick={close}>Bosh sahifa</Link>
        <Link href="/mahsulotlarimiz" onClick={close}>Mahsulotlar</Link>
        <a href="/#about" onClick={close}>Biz haqimizda</a>
        <a href="/#reviews" onClick={close}>Mijozlar fikri</a>
        <a href="/#faq" onClick={close}>FAQ</a>
        {auth.user?.is_admin && (
          <Link href="/admin" onClick={close}>Admin</Link>
        )}
      </nav>
      <button
        className="btn btn-primary nav-cta"
        onClick={() => { close(); openModal() }}
      >
        Buyurtma berish
      </button>
      <button
        className="hamburger"
        aria-label="Menyu"
        onClick={() => setOpen((o) => !o)}
      >
        <span></span><span></span><span></span>
      </button>
    </header>
  )
}
