import { Link, router } from '@inertiajs/react'
import type { ReactNode } from 'react'

export type Col<T> = {
  key: string
  label: string
  render: (row: T) => ReactNode
  align?: 'left' | 'right' | 'center'
}

type Props<T extends { id: number }> = {
  rows: T[]
  cols: Col<T>[]
  editHref: (row: T) => string
  destroyHref?: (row: T) => string
  createHref?: string
  createLabel?: string
}

export default function DataTable<T extends { id: number }>({
  rows, cols, editHref, destroyHref, createHref, createLabel = "Yangi qo'shish",
}: Props<T>) {
  function destroy(row: T) {
    if (!destroyHref) return
    if (!confirm("O'chirish?")) return
    router.delete(destroyHref(row), { preserveScroll: true })
  }

  return (
    <div className="admin-card">
      {createHref && (
        <div className="admin-table-toolbar">
          <Link href={createHref} className="admin-btn-primary">+ {createLabel}</Link>
        </div>
      )}
      <table className="admin-table">
        <thead>
          <tr>
            {cols.map((c) => (
              <th key={c.key} style={{ textAlign: c.align ?? 'left' }}>{c.label}</th>
            ))}
            <th style={{ textAlign: 'right' }}>Amallar</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={cols.length + 1} className="admin-empty">Hech narsa yo'q.</td></tr>
          )}
          {rows.map((r) => (
            <tr key={r.id}>
              {cols.map((c) => (
                <td key={c.key} style={{ textAlign: c.align ?? 'left' }}>{c.render(r)}</td>
              ))}
              <td style={{ textAlign: 'right' }}>
                <Link href={editHref(r)} className="admin-link">Tahrirlash</Link>
                {destroyHref && (
                  <button onClick={() => destroy(r)} className="admin-link-danger">O'chirish</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
