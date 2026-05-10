import { usePage } from '@inertiajs/react'
import { useState } from 'react'
import { useOrder } from '../site/order-context'
import type { HomePageProps } from '../site/types'

export default function Faq() {
  const { faqs } = usePage<HomePageProps>().props
  const [openId, setOpenId] = useState<number | null>(faqs[0]?.id ?? null)
  const { openModal } = useOrder()

  if (!faqs.length) return null

  return (
    <section className="faq" id="faq">
      <div className="faq-grid">
        <div className="faq-intro">
          <span className="kicker">FAQ</span>
          <h2>Ko'p so'raladigan savollar.</h2>
          <p>Eng ko'p beriladigan savollarga javoblar. Boshqa savol bo'lsa — yozing, bir kun ichida javob beramiz.</p>
          <button className="btn btn-primary" onClick={() => openModal()}>Hozir buyurtma bering</button>
        </div>
        <div className="faq-list">
          {faqs.map((it) => (
            <details
              key={it.id}
              open={openId === it.id}
              onToggle={(e) => {
                if ((e.target as HTMLDetailsElement).open) setOpenId(it.id)
                else if (openId === it.id) setOpenId(null)
              }}
            >
              <summary>
                {it.question}
                <span className="faq-plus">+</span>
              </summary>
              <p>{it.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
