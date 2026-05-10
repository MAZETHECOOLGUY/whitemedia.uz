import { Link, usePage } from '@inertiajs/react'
import { useEffect, useState } from 'react'
import { useOrder } from '../site/order-context'
import { PRODUCT_DETAILS } from '../site/product-fallback'
import { resolveImage } from '../site/resolve-image'
import type { HeroSlideApi, HomePageProps } from '../site/types'
import { useSwipe } from '../site/use-swipe'

const INTERVAL = 5000

function renderTitle(s: HeroSlideApi) {
  return (
    <>
      {s.title_before}
      {s.highlight1 && <span className="hl-peach">{s.highlight1}</span>}
      {s.middle && <br />}{s.middle && s.middle.replace(/^\s/, ' ')}
      {s.highlight2 && <span className="hl-mint">{s.highlight2}</span>}
      {s.title_after}
    </>
  )
}

export default function Hero() {
  const { openModal } = useOrder()
  const { heroSlides } = usePage<HomePageProps>().props
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || heroSlides.length < 2) return
    const t = setInterval(() => setIdx((i) => (i + 1) % heroSlides.length), INTERVAL)
    return () => clearInterval(t)
  }, [paused, heroSlides.length])

  const swipe = useSwipe(
    () => setIdx((i) => (i - 1 + heroSlides.length) % heroSlides.length),
    () => setIdx((i) => (i + 1) % heroSlides.length),
    setPaused,
  )

  if (heroSlides.length === 0) return null
  const slide = heroSlides[idx % heroSlides.length]
  const ctaProductName = slide.product_slug
    ? PRODUCT_DETAILS[slide.product_slug]?.name ?? slide.product_slug
    : undefined

  return (
    <section className="hero">
      <div className="hero-blob blob-1"></div>
      <div className="hero-blob blob-2"></div>
      <div className="hero-blob blob-3"></div>

      <div
        className="hero-grid"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        {...swipe}
      >
        <div className="hero-text">
          <span className="pill pill-mint hero-fade" key={`pill-${slide.id}`}>{slide.pill}</span>
          <h1 className="hero-title hero-fade" key={`title-${slide.id}`}>{renderTitle(slide)}</h1>
          <p className="hero-desc hero-fade" key={`desc-${slide.id}`}>{slide.description}</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => openModal(ctaProductName)}>{slide.cta_label}</button>
            {slide.product_slug && (
              <Link href={`/mahsulot/${slide.product_slug}`} className="btn btn-ghost">Batafsil →</Link>
            )}
          </div>

          <div className="hero-dots" role="tablist" aria-label="Mahsulotlar">
            {heroSlides.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={i === idx}
                aria-label={s.product_slug ?? `slide-${i}`}
                className={`hero-dot${i === idx ? ' active' : ''}`}
                onClick={() => setIdx(i)}
              />
            ))}
          </div>

          <div className="hero-trust">
            <div className="trust-item"><strong>500K+</strong><span>mijoz</span></div>
            <div className="trust-divider"></div>
            <div className="trust-item"><strong>4.9★</strong><span>12 300+ baho</span></div>
            <div className="trust-divider"></div>
            <div className="trust-item"><strong>100%</strong><span>tabiiy tarkib</span></div>
          </div>
        </div>

        <div className="hero-product">
          <div className="hero-card">
            <div className="hero-card-glow"></div>
            {slide.image && (
              <img
                key={`img-${slide.id}`}
                className="hero-photo hero-fade"
                src={resolveImage(slide.image) ?? ''}
                alt={slide.product_slug ?? ''}
              />
            )}
            {slide.badges?.map((b, i) => (
              <div key={`${slide.id}-${i}`} className={`float-badge fb-${i + 1} hero-fade`}>
                <span>{b.icon}</span>
                <div>
                  <strong>{b.strong}</strong>
                  <small>{b.small}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
