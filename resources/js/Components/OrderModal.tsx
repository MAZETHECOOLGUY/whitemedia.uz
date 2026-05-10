import { router } from '@inertiajs/react'
import { useEffect, useState, type FormEvent } from 'react'
import { useOrder } from '../site/order-context'

const PRODUCT_OPTIONS = [
  'Actimed Kids — bolalar uchun',
  'Fito Diabetic — diabet uchun',
  "Collagen NEO+ — go'zallik uchun",
]

export default function OrderModal() {
  const { open, product, closeModal } = useOrder()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [chosen, setChosen] = useState(PRODUCT_OPTIONS[0])
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (open) {
      setStatus('idle')
      setError(null)
      if (product) setChosen(product)
    }
  }, [open, product])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, closeModal])

  if (!open) return null

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setError(null)
    router.post(
      '/orders',
      { name, phone, product: chosen },
      {
        preserveScroll: true,
        preserveState: true,
        onSuccess: () => {
          setStatus('ok')
          setName('')
          setPhone('')
        },
        onError: (errs) => {
          setStatus('err')
          const first = Object.values(errs)[0]
          setError(typeof first === 'string' ? first : 'Xatolik')
        },
      },
    )
  }

  const sent = status === 'ok'
  const sending = status === 'sending'

  return (
    <div className="modal-backdrop" onClick={closeModal}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" aria-label="Yopish" onClick={closeModal}>×</button>
        <span className="kicker">Buyurtma</span>
        <h2 id="order-modal-title">Buyurtma <span className="hl-peach">bering</span>.</h2>
        <p className="modal-lead">
          Raqamingizni qoldiring — mutaxassisimiz siz bilan bog'lanadi va eng yaqin kunlarda mahsulotni yetkazib beradi.
        </p>

        {!sent ? (
          <form className="order-form modal-form" onSubmit={onSubmit}>
            <label>
              Mahsulot
              <select required value={chosen} onChange={(e) => setChosen(e.target.value)}>
                {PRODUCT_OPTIONS.map((p) => <option key={p}>{p}</option>)}
                {product && !PRODUCT_OPTIONS.includes(product) && <option>{product}</option>}
              </select>
            </label>
            <label>
              Ismingiz
              <input
                type="text"
                required
                placeholder="Ismingiz"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label>
              Telefon raqam
              <input
                type="tel"
                required
                placeholder="+998 90 000 00 00"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
            <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
              {sending ? 'Yuborilmoqda...' : 'Buyurtma berish →'}
            </button>
            {status === 'err' && error && (
              <div className="order-success" style={{ display: 'block', background: '#FBE2E5', color: '#9B2730' }}>
                Xatolik: {error}
              </div>
            )}
          </form>
        ) : (
          <div className="modal-success">
            <div className="modal-success-icon">✨</div>
            <h3>Rahmat!</h3>
            <p>Tez orada mutaxassis siz bilan bog'lanadi.</p>
            <button className="btn btn-primary btn-block" onClick={closeModal}>Yopish</button>
          </div>
        )}
      </div>
    </div>
  )
}
