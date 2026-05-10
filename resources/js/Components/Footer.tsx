import { Link } from '@inertiajs/react'
import Brand from './Brand'
import { useOrder } from '../site/order-context'

export default function Footer() {
  const { openModal } = useOrder()
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="foot-brand">
          <Brand light />
          <p>Tabiiy va sifatli mahsulotlar orqali sog'lom hayot — butun oilangiz uchun.</p>
          <div className="socials">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Telegram">TG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="YouTube">YT</a>
          </div>
        </div>
        <div className="foot-col">
          <h4>Havolalar</h4>
          <Link href="/">Bosh sahifa</Link>
          <Link href="/mahsulotlarimiz">Mahsulotlar</Link>
          <a href="/#reviews">Mijozlar fikri</a>
          <a href="/#faq">FAQ</a>
        </div>
        <div className="foot-col">
          <h4>Aloqa</h4>
          <a href="tel:+998901234567">+998 90 123 45 67</a>
          <a href="mailto:info@actimed.uz">info@actimed.uz</a>
          <button
            type="button"
            onClick={() => openModal()}
            style={{ background: 'none', border: 0, padding: 0, color: 'inherit', cursor: 'pointer', font: 'inherit', textAlign: 'left' }}
          >
            Buyurtma berish
          </button>
        </div>
        <div className="foot-col">
          <h4>Bizning manzil</h4>
          <a href="#">Toshkent sh.,</a>
          <a href="#">Mirzo Ulug'bek tumani</a>
          <a href="#">Dushanba–Shanba: 9:00–19:00</a>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© 2025 Actimed. Barcha huquqlar himoyalangan.</span>
        <span><a href="#">Maxfiylik</a> · <a href="#">Foydalanish shartlari</a></span>
      </div>
    </footer>
  )
}
