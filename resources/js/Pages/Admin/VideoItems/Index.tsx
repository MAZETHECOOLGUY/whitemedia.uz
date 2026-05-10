import { Head } from '@inertiajs/react'
import DataTable from '../../../Components/admin/DataTable'
import AdminLayout from '../../../Layouts/AdminLayout'
import type { VideoItem } from '../../../site/types'

type Item = VideoItem & { active: boolean }

function Index({ items }: { items: Item[] }) {
  return (
    <>
      <Head title="Videolar" />
      <DataTable<Item>
        rows={items}
        cols={[
          { key: 'sort', label: '#', render: (r) => r.sort, align: 'center' },
          { key: 'preview', label: 'Gradient', render: (r) => <div style={{ width: 40, height: 40, borderRadius: 8, background: `linear-gradient(135deg,${r.gradient_from},${r.gradient_to})` }} /> },
          { key: 'tag', label: 'Yorliq', render: (r) => r.tag },
          { key: 'title', label: 'Sarlavha', render: (r) => <strong>{r.title}</strong> },
          { key: 'duration', label: 'Vaqt', render: (r) => r.duration },
          { key: 'active', label: 'Faol', render: (r) => <span className={`admin-badge ${r.active ? 'admin-badge-ok' : 'admin-badge-off'}`}>{r.active ? 'Ha' : "Yo'q"}</span> },
        ]}
        editHref={(r) => `/admin/video-items/${r.id}/edit`}
        destroyHref={(r) => `/admin/video-items/${r.id}`}
        createHref="/admin/video-items/create"
      />
    </>
  )
}
Index.layout = (page: React.ReactNode) => <AdminLayout title="Videolar">{page}</AdminLayout>
export default Index
