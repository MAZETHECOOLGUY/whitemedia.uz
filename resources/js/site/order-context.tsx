import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

type OrderContextValue = {
  open: boolean
  product: string | null
  openModal: (product?: string) => void
  closeModal: () => void
}

const OrderContext = createContext<OrderContextValue | null>(null)

export function OrderProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [product, setProduct] = useState<string | null>(null)

  const openModal = useCallback((p?: string) => {
    setProduct(p ?? null)
    setOpen(true)
  }, [])
  const closeModal = useCallback(() => setOpen(false), [])

  return (
    <OrderContext.Provider value={{ open, product, openModal, closeModal }}>
      {children}
    </OrderContext.Provider>
  )
}

export function useOrder() {
  const ctx = useContext(OrderContext)
  if (!ctx) throw new Error('useOrder outside provider')
  return ctx
}
