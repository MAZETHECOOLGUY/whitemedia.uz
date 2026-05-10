import { Head, Link, useForm } from '@inertiajs/react'
import { FormSection, TextareaField } from '../../../Components/admin/Field'
import AdminLayout from '../../../Layouts/AdminLayout'

type Order = {
  id: number
  name: string
  phone: string
  child_age: string | null
  product: string | null
  status: string
  notes: string | null
  created_at: string
}

const STATUSES = [
  { value: 'new', label: 'Yangi' },
  { value: 'contacted', label: "Bog'lanildi" },
  { value: 'fulfilled', label: 'Yetkazildi' },
  { value: 'cancelled', label: 'Bekor qilindi' },
]

function Edit({ item }: { item: Order }) {
  const { data, setData, patch, processing, errors } = useForm({
    status: item.status,
    notes: item.notes ?? '',
  })

  function submit(e: React.FormEvent) {
    e.preventDefault()
    patch(`/admin/orders/${item.id}`)
  }

  return (
    <>
      <Head title={`Buyurtma #${item.id}`} />
      <form onSubmit={submit} className="admin-form">
        <FormSection title={`Buyurtma #${item.id}`}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, padding: 14, background: '#FAFAF6', borderRadius: 10 }}>
            <div><strong>Ism:</strong><br />{item.name}</div>
            <div><strong>Telefon:</strong><br /><a href={`tel:${item.phone}`}>{item.phone}</a></div>
            <div><strong>Yosh:</strong><br />{item.child_age ?? '—'}</div>
            <div><strong>Mahsulot:</strong><br />{item.product ?? '—'}</div>
            <div><strong>Sana:</strong><br />{new Date(item.created_at).toLocaleString('uz-UZ')}</div>
          </div>

          <label className="admin-field">
            <span className="admin-field-label">Holat</span>
            <select className="admin-input" value={data.status} onChange={(e) => setData('status', e.target.value)}>
              {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            {errors.status && <small className="admin-field-error">{errors.status}</small>}
          </label>

          <TextareaField label="Izohlar" value={data.notes} onChange={(v) => setData('notes', v)} rows={4} />
        </FormSection>
        <div className="admin-form-actions">
          <Link href="/admin/orders" className="admin-btn-ghost">Orqaga</Link>
          <button type="submit" className="admin-btn-primary" disabled={processing}>{processing ? 'Saqlanmoqda…' : 'Saqlash'}</button>
        </div>
      </form>
    </>
  )
}
Edit.layout = (page: React.ReactNode) => <AdminLayout title="Buyurtma">{page}</AdminLayout>
export default Edit
