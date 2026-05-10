type Props = { light?: boolean }

export default function Brand({ light = false }: Props) {
  return (
    <a href="#" className={`brand${light ? ' brand-light' : ''}`}>
      <span className="brand-mark">
        <svg viewBox="0 0 32 32" width={light ? 26 : 28} height={light ? 26 : 28} aria-hidden="true">
          <path
            d="M16 4c0 6 4 8 4 14a8 8 0 11-16 0c0-4 4-6 6-10 1.5-3 4-4 6-4z"
            fill={light ? '#A8D88A' : '#7BB661'}
          />
          {!light && (
            <path d="M16 4c2 4 6 4 10 4-1 5-5 7-9 6" fill="#A8D88A" />
          )}
        </svg>
      </span>
      Actimed
    </a>
  )
}
