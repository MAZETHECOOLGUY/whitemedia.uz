import { usePage } from '@inertiajs/react'
import type { HomePageProps } from '../site/types'

export default function VideoStrip() {
  const { videos } = usePage<HomePageProps>().props
  if (!videos.length) return null

  const all = [...videos, ...videos]

  return (
    <section className="video-strip">
      <div className="section-head">
        <span className="kicker">Videolarda ko'ring</span>
        <h2>Haqiqiy oilalar, <span className="hl-peach">haqiqiy natijalar</span>.</h2>
      </div>
      <div className="vmarquee">
        <div className="vmarquee-track">
          {all.map((c, i) => (
            <a
              key={`${c.id}-${i}`}
              className="vcard"
              href={c.url ?? '#'}
              target={c.url ? '_blank' : undefined}
              rel={c.url ? 'noreferrer' : undefined}
              style={{ background: `linear-gradient(135deg,${c.gradient_from},${c.gradient_to})` }}
              aria-hidden={i >= videos.length}
            >
              <div className="vshorts-badge">SHORTS</div>
              <div className="vduration">{c.duration}</div>
              <div className="vplay">▶</div>
              <span className="vtag">{c.tag}</span>
              <span className="vtitle">{c.title}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
