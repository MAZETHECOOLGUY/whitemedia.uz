const items = [
  { cls: 'bc-1', icon: '🛡️', title: 'Kunlik immunitet', text: "Vitamin C, sink va elderberry birgalikda kichik himoyani butun mavsum bo'yi mustahkamlab turadi." },
  { cls: 'bc-2', icon: '🦴', title: 'Suyak va tishlar', text: "Vitamin D3 va kalsiy sog'lom o'sish, qomat va kuchli tishlarni qo'llab-quvvatlaydi." },
  { cls: 'bc-3', icon: '🧠', title: 'Miya va diqqat', text: "Xolin, B-kompleks va Omega-3 xotira, o'qish qobiliyati va barqaror kayfiyatga yordam beradi." },
  { cls: 'bc-4', icon: '👀', title: "Sog'lom ko'z", text: "Vitamin A va lyutein bolalarning ko'zini ekran va yorqin nurdan himoya qiladi." },
  { cls: 'bc-5', icon: '🌱', title: 'Tanlab ovqatlanuvchilar uchun', text: "Sabzavot yemay turgan bolalar uchun vitamin yetishmovchiligini to'ldiradi. Bolalar yoqtiradigan ta'm." },
  { cls: 'bc-6', icon: '💚', title: 'Oshqozonga yumshoq', text: "Qo'shimcha shakar va sun'iy bo'yoqsiz. Har bir partiya og'ir metallar uchun tekshiriladi." },
]

export default function Benefits() {
  return (
    <section className="benefits" id="benefits">
      <div className="section-head">
        <span className="kicker">Nega ota-onalar tanlaydi</span>
        <h2>Bitta yumshoq vitamin, <span className="hl-mint">olti katta foyda</span>.</h2>
      </div>
      <div className="benefit-grid">
        {items.map((it) => (
          <article key={it.cls} className={`benefit-card ${it.cls}`}>
            <div className="bc-icon">{it.icon}</div>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
