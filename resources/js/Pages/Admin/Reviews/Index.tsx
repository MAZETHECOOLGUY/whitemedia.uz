import { Head } from '@inertiajs/react'
import DataTable from '../../../Components/admin/DataTable'
import AdminLayout from '../../../Layouts/AdminLayout'
import type { Review } from '../../../site/types'

type Item = Review & { active: boolean }

function Index({ items }: { items: Item[] }) {
  return (
    <>
      <Head title="Sharhlar" />
      <DataTable<Item>
        rows={items}
        cols={[
          { key: 'sort', label: '#', render: (r) => r.sort, align: 'center' },
          { key: 'name', label: 'Ism', render: (r) => <strong>{r.name}</strong> },
          { key: 'city', label: 'Shahar', render: (r) => r.city ?? '—' },
          { key: 'stars', label: 'Reyting', render: (r) => '★'.repeat(r.stars) },
          { key: 'active', label: 'Faol', render: (r) => <span className={`admin-badge ${r.active ? 'admin-badge-ok' : 'admin-badge-off'}`}>{r.active ? 'Ha' : "Yo'q"}</span> },
        ]}
        editHref={(r) => `/admin/reviews/${r.id}/edit`}
        destroyHref={(r) => `/admin/reviews/${r.id}`}
        createHref="/admin/reviews/create"
      />
    </>
  )
}
Index.layout = (page: React.ReactNode) => <AdminLayout title="Sharhlar">{page}</AdminLayout>
export default Index
