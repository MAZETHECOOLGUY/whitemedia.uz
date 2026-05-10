import { Head, router } from '@inertiajs/react'
import DataTable from '../../../Components/admin/DataTable'
import AdminLayout from '../../../Layouts/AdminLayout'

type Order = {
  id: number
  name: string
  phone: string
  child_age: string | null
  product: string | null
  status: string
  created_at: string
}

const STATUSES = ['', 'new', 'contacted', 'fulfilled', 'cancelled']

function Index({ items, filter }: { items: Order[]; filter: { status: string | null } }) {
  function setStatus(s: string) {
    router.get('/admin/orders', s ? { status: s } : {}, { preserveState: true, replace: true })
  }

  return (
    <>
      <Head title="Buyurtmalar" />
      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
        {STATUSES.map((s) => (
          <button
            key={s || 'all'}
            type="button"
            className={(filter.status ?? '') === s ? 'admin-btn-primary' : 'admin-btn-ghost'}
            onClick={() => setStatus(s)}
            style={{ padding: '7px 14px', fontSize: '.84rem' }}
          >
            {s || 'Hammasi'}
          </button>
        ))}
      </div>
      <DataTable<Order>
        rows={items}
        cols={[
          { key: 'created_at', label: 'Sana', render: (r) => new Date(r.created_at).toLocaleString('uz-UZ') },
          { key: 'name', label: 'Ism', render: (r) => <strong>{r.name}</strong> },
          { key: 'phone', label: 'Telefon', render: (r) => <a href={`tel:${r.phone}`}>{r.phone}</a> },
          { key: 'child_age', label: 'Yosh', render: (r) => r.child_age ?? '—' },
          { key: 'product', label: 'Mahsulot', render: (r) => r.product ?? '—' },
          { key: 'status', label: 'Holat', render: (r) => <span className={`admin-badge admin-badge-${r.status}`}>{r.status}</span> },
        ]}
        editHref={(r) => `/admin/orders/${r.id}/edit`}
        destroyHref={(r) => `/admin/orders/${r.id}`}
      />
    </>
  )
}
Index.layout = (page: React.ReactNode) => <AdminLayout title="Buyurtmalar">{page}</AdminLayout>
export default Index
