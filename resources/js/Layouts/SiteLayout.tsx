import type { ReactNode } from 'react'
import Footer from '../Components/Footer'
import Nav from '../Components/Nav'
import OrderModal from '../Components/OrderModal'
import { OrderProvider } from '../site/order-context'

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <OrderProvider>
      <Nav />
      {children}
      <Footer />
      <OrderModal />
    </OrderProvider>
  )
}
