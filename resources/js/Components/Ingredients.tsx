import { useEffect, useState } from 'react'
import { PRODUCT_DETAILS } from '../site/product-fallback'
import { useSwipe } from '../site/use-swipe'

type Slide = {
  slug: string
  image: string
  orbits: string[]
  kicker: string
  title: React.ReactNode
  lead: string
}

const SLIDES: Slide[] = [
  {
    slug: 'actimed-kids',
    image: '/img/actimed-kids.png',
    orbits: ['A', 'D3', 'C', 'Zn', 'B12', 'Ω3'],
    kicker: 'Tarkibida nimalar bor',
    title: <>13 ta foydali modda. <span className="hl-peach">Hech qanday keraksiz qo'shimcha yo'q.</span></>,
    lead: "Har bir Actimed Kids vitamini 3–12 yoshli bolaga aynan kerak bo'lgan vitamin va minerallarni klinik tasdiqlangan dozada beradi.",
  },
  {
    slug: 'fito-diabetic',
    image: '/img/fito-diabetic.png',
    orbits: ['G', 'T', 'Q', 'S', 'D', 'B'],
    kicker: 'Fito Diabetic tarkibi',
    title: <>12+ dorivor giyoh. <span className="hl-mint">Diabetga qarshi tabiiy kuch.</span></>,
    lead: "Fito Diabetic — qon shakar darajasini me'yorlashga yordam beruvchi giyoh ekstraktlari kompleksi. Klinik sinovdan o'tgan.",
  },
  {
    slug: 'collagen-neo',
    image: '/img/collagen-neo.png',
    orbits: ['Col', 'HA', 'C', 'B', 'Zn', 'E'],
    kicker: 'Collagen NEO+ tarkibi',
    title: <>Premium kollagen formulasi. <span className="hl-peach">Teri, soch va bo'g'imlar uchun.</span></>,
    lead: 'Gidrolizlangan dengiz kollageni gialuron kislotasi va vitaminlar bilan boyitilgan. Yengil so\'riluvchi kukun.',
  },
]

const INTERVAL = 5000
const ORBIT_CLASSES = ['orbit-a', 'orbit-b', 'orbit-c', 'orbit-d', 'orbit-e', 'orbit-f']

export default function Ingredients() {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), INTERVAL)
    return () => clearInterval(t)
  }, [paused])

  const swipe = useSwipe(
    () => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length),
    () => setIdx((i) => (i + 1) % SLIDES.length),
    setPaused,
  )

  const slide = SLIDES[idx]
  const composition = PRODUCT_DETAILS[slide.slug].composition ?? []

  return (
    <section className="ingredients" id="ingredients">
      <div
        className="ing-grid"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        {...swipe}
      >
        <div className="ing-visual">
          <div className="ing-circle">
            <img
              key={`img-${slide.slug}`}
              className="ing-photo hero-fade"
              src={slide.image}
              alt={slide.slug}
            />
            {slide.orbits.map((label, i) => (
              <span
                key={`${slide.slug}-${i}`}
                className={`orbit ${ORBIT_CLASSES[i]} hero-fade`}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
        <div className="ing-content">
          <span className="kicker hero-fade" key={`k-${slide.slug}`}>{slide.kicker}</span>
          <h2 className="hero-fade" key={`t-${slide.slug}`}>{slide.title}</h2>
          <p className="ing-lead hero-fade" key={`l-${slide.slug}`}>{slide.lead}</p>

          <div className="hero-dots ing-dots" role="tablist" aria-label="Mahsulot tarkibi">
            {SLIDES.map((s, i) => (
              <button
                key={s.slug}
                role="tab"
                aria-selected={i === idx}
                aria-label={s.slug}
                className={`hero-dot${i === idx ? ' active' : ''}`}
                onClick={() => setIdx(i)}
              />
            ))}
          </div>

          <div className="ing-table" key={`tbl-${slide.slug}`}>
            {composition.map((row, i) => (
              <div className="ing-row hero-fade" key={i} style={{ animationDelay: `${i * 30}ms` }}>
                <span>{row.name}</span>
                <span>{row.dose}</span>
                {row.note && <small>{row.note}</small>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
