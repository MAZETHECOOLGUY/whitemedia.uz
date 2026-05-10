import type { ChangeEvent, ReactNode } from 'react'

type Common = {
  label: string
  error?: string
  hint?: string
  className?: string
}

export function TextField({
  label, error, hint, value, onChange, type = 'text', placeholder, required, className,
}: Common & {
  value: string | number
  onChange: (v: string) => void
  type?: 'text' | 'email' | 'tel' | 'url' | 'number' | 'password'
  placeholder?: string
  required?: boolean
}) {
  return (
    <label className={`admin-field ${className ?? ''}`}>
      <span className="admin-field-label">{label}</span>
      <input
        className="admin-input"
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
      />
      {hint && <small className="admin-field-hint">{hint}</small>}
      {error && <small className="admin-field-error">{error}</small>}
    </label>
  )
}

export function TextareaField({
  label, error, hint, value, onChange, rows = 4, placeholder, required, className,
}: Common & {
  value: string
  onChange: (v: string) => void
  rows?: number
  placeholder?: string
  required?: boolean
}) {
  return (
    <label className={`admin-field ${className ?? ''}`}>
      <span className="admin-field-label">{label}</span>
      <textarea
        className="admin-input"
        value={value ?? ''}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
      />
      {hint && <small className="admin-field-hint">{hint}</small>}
      {error && <small className="admin-field-error">{error}</small>}
    </label>
  )
}

export function ToggleField({
  label, value, onChange, hint,
}: { label: string; value: boolean; onChange: (v: boolean) => void; hint?: string }) {
  return (
    <label className="admin-toggle">
      <input
        type="checkbox"
        checked={!!value}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{label}</span>
      {hint && <small className="admin-field-hint">{hint}</small>}
    </label>
  )
}

export function ColorField({
  label, value, onChange,
}: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="admin-field">
      <span className="admin-field-label">{label}</span>
      <span className="admin-color-row">
        <input type="color" value={value || '#000000'} onChange={(e) => onChange(e.target.value)} />
        <input
          className="admin-input"
          type="text"
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#FFD2B8"
        />
      </span>
    </label>
  )
}

export function FileField({
  label, current, onChange, accept = 'image/*', hint,
}: {
  label: string
  current?: string | null
  onChange: (file: File | null) => void
  accept?: string
  hint?: string
}) {
  function handle(e: ChangeEvent<HTMLInputElement>) {
    onChange(e.target.files?.[0] ?? null)
  }
  return (
    <label className="admin-field">
      <span className="admin-field-label">{label}</span>
      {current && <a className="admin-file-current" href={current.startsWith('http') ? current : `/storage/${current}`} target="_blank" rel="noreferrer">Joriy fayl ↗</a>}
      <input className="admin-input" type="file" accept={accept} onChange={handle} />
      {hint && <small className="admin-field-hint">{hint}</small>}
    </label>
  )
}

export function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="admin-section">
      <h2>{title}</h2>
      <div className="admin-section-body">{children}</div>
    </section>
  )
}
