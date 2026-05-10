import { usePage } from '@inertiajs/react'
import type { HomePageProps } from '../site/types'

export default function Reviews() {
  const { reviews } = usePage<HomePageProps>().props
  if (!reviews.length) return null
  return (
    <section className="reviews" id="reviews">
      <div className="section-head">
        <span className="kicker">Mijozlar fikri</span>
        <h2>Ularning hayotini <span className="hl-mint">o'zgartirdik</span>.</h2>
      </div>
      <div className="review-grid">
        {reviews.map((r) => (
          <article className="review" key={r.id}>
            <div className="r-stars">{'★'.repeat(r.stars)}</div>
            <p>"{r.content}"</p>
            <footer>
              <div className="r-avatar" style={{ background: r.avatar_color }}>{r.initials}</div>
              <div>
                <strong>{r.name}</strong>
                <span>{[r.role, r.city].filter(Boolean).join(' · ')}</span>
              </div>
            </footer>
          </article>
        ))}
      </div>
    </section>
  )
}
