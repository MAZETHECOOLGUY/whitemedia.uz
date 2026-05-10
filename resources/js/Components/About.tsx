export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-grid">
        <div className="about-text">
          <span className="kicker">Biz haqimizda</span>
          <h2>Sog'liq — eng katta boylik.</h2>
          <p>
            Actimed kompaniyasi tabiiy va ekologik toza xom ashyolardan yuqori sifatli sog'liq mahsulotlari ishlab chiqaradi. Har bir mahsulot xalqaro standartlar asosida sertifikatlangan va pediatr-nutritsiologlar tomonidan ko'rib chiqilgan. Yumshoq ta'm, mevali xushbo'y, qo'shimcha shakar yo'q.
          </p>
          <ul className="checks">
            <li>13 ta muhim vitamin va mineral</li>
            <li>Sun'iy bo'yoq, ta'm va shirinlatuvchilarsiz</li>
            <li>GMOsiz · glyutensiz · vegetarian</li>
            <li>3–12 yoshdagi bolalar uchun mos doza</li>
          </ul>
        </div>
        <div className="stats">
          <div className="stat"><div className="stat-num">500K+</div><div className="stat-label">Mijoz</div></div>
          <div className="stat"><div className="stat-num">8+</div><div className="stat-label">Yil tajriba</div></div>
          <div className="stat"><div className="stat-num">50+</div><div className="stat-label">Mahsulot</div></div>
          <div className="stat"><div className="stat-num">30+</div><div className="stat-label">Davlat</div></div>
        </div>
      </div>
    </section>
  )
}
