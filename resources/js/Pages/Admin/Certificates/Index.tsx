import { Head } from '@inertiajs/react'
import DataTable from '../../../Components/admin/DataTable'
import AdminLayout from '../../../Layouts/AdminLayout'
import { resolveImage } from '../../../site/resolve-image'
import type { Certificate } from '../../../site/types'

type Item = Certificate & { active: boolean }

function Index({ items }: { items: Item[] }) {
  return (
    <>
      <Head title="Sertifikatlar" />
      <DataTable<Item>
        rows={items}
        cols={[
          { key: 'sort', label: '#', render: (r) => r.sort, align: 'center' },
          { key: 'mark', label: 'Belgi', render: (r) => <span style={{ fontSize: '1.3rem' }}>{r.mark}</span> },
          { key: 'title', label: 'Sarlavha', render: (r) => <strong>{r.title}</strong> },
          { key: 'subtitle', label: 'Izoh', render: (r) => r.subtitle ?? '—' },
          { key: 'file', label: 'Fayl', render: (r) => r.file ? <a className="admin-link" href={resolveImage(r.file) ?? '#'} target="_blank" rel="noreferrer">Ko'rish ↗</a> : '—' },
          { key: 'active', label: 'Faol', render: (r) => <span className={`admin-badge ${r.active ? 'admin-badge-ok' : 'admin-badge-off'}`}>{r.active ? 'Ha' : "Yo'q"}</span> },
        ]}
        editHref={(r) => `/admin/certificates/${r.id}/edit`}
        destroyHref={(r) => `/admin/certificates/${r.id}`}
        createHref="/admin/certificates/create"
      />
    </>
  )
}
Index.layout = (page: React.ReactNode) => <AdminLayout title="Sertifikatlar">{page}</AdminLayout>
export default Index
