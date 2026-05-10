type Field = { name: string; label: string; placeholder?: string }
type Row = Record<string, string>

type Props = {
  label: string
  value: Row[]
  onChange: (rows: Row[]) => void
  fields: Field[]
  addLabel?: string
}

export default function RepeaterField({ label, value, onChange, fields, addLabel = "Qo'shish" }: Props) {
  const rows: Row[] = Array.isArray(value) ? value : []

  function update(idx: number, name: string, v: string) {
    const next = rows.map((r, i) => (i === idx ? { ...r, [name]: v } : r))
    onChange(next)
  }

  function add() {
    const empty = Object.fromEntries(fields.map((f) => [f.name, '']))
    onChange([...rows, empty])
  }

  function remove(idx: number) {
    onChange(rows.filter((_, i) => i !== idx))
  }

  function move(idx: number, dir: -1 | 1) {
    const j = idx + dir
    if (j < 0 || j >= rows.length) return
    const next = rows.slice()
    const tmp = next[idx]
    next[idx] = next[j]
    next[j] = tmp
    onChange(next)
  }

  return (
    <div className="admin-field">
      <span className="admin-field-label">{label}</span>
      <div className="admin-repeater">
        {rows.map((r, i) => (
          <div className="admin-repeater-row" key={i}>
            {fields.map((f) => (
              <input
                key={f.name}
                className="admin-input"
                placeholder={f.placeholder ?? f.label}
                value={r[f.name] ?? ''}
                onChange={(e) => update(i, f.name, e.target.value)}
              />
            ))}
            <div className="admin-repeater-actions">
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} title="Yuqoriga">↑</button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === rows.length - 1} title="Pastga">↓</button>
              <button type="button" onClick={() => remove(i)} title="O'chirish" className="admin-repeater-del">×</button>
            </div>
          </div>
        ))}
        <button type="button" className="admin-btn-ghost" onClick={add}>+ {addLabel}</button>
      </div>
    </div>
  )
}
