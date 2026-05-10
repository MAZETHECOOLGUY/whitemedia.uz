import { Head } from '@inertiajs/react'
import DataTable from '../../../Components/admin/DataTable'
import AdminLayout from '../../../Layouts/AdminLayout'
import type { FaqItem } from '../../../site/types'

type Item = FaqItem & { active: boolean }

function Index({ items }: { items: Item[] }) {
  return (
    <>
      <Head title="FAQ" />
      <DataTable<Item>
        rows={items}
        cols={[
          { key: 'sort', label: '#', render: (r) => r.sort, align: 'center' },
          { key: 'q', label: 'Savol', render: (r) => <strong>{r.question}</strong> },
          { key: 'active', label: 'Faol', render: (r) => <span className={`admin-badge ${r.active ? 'admin-badge-ok' : 'admin-badge-off'}`}>{r.active ? 'Ha' : "Yo'q"}</span> },
        ]}
        editHref={(r) => `/admin/faq-items/${r.id}/edit`}
        destroyHref={(r) => `/admin/faq-items/${r.id}`}
        createHref="/admin/faq-items/create"
      />
    </>
  )
}
Index.layout = (page: React.ReactNode) => <AdminLayout title="FAQ">{page}</AdminLayout>
export default Index
