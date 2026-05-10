import { Head } from '@inertiajs/react'
import DataTable from '../../../Components/admin/DataTable'
import AdminLayout from '../../../Layouts/AdminLayout'
import { resolveImage } from '../../../site/resolve-image'
import type { HeroSlideApi } from '../../../site/types'

type Item = HeroSlideApi & { active: boolean }

function Index({ items }: { items: Item[] }) {
  return (
    <>
      <Head title="Hero slaydlar" />
      <DataTable<Item>
        rows={items}
        cols={[
          { key: 'sort', label: '#', render: (r) => r.sort, align: 'center' },
          { key: 'image', label: 'Rasm', render: (r) => r.image ? <img className="admin-img-thumb" src={resolveImage(r.image) ?? ''} alt="" /> : '—' },
          { key: 'pill', label: 'Pill / mahsulot', render: (r) => <><strong>{r.pill}</strong><br /><small style={{ color: '#7A857A' }}>{r.product_slug ?? '—'}</small></> },
          { key: 'active', label: 'Faol', render: (r) => <span className={`admin-badge ${r.active ? 'admin-badge-ok' : 'admin-badge-off'}`}>{r.active ? 'Ha' : "Yo'q"}</span> },
        ]}
        editHref={(r) => `/admin/hero-slides/${r.id}/edit`}
        destroyHref={(r) => `/admin/hero-slides/${r.id}`}
        createHref="/admin/hero-slides/create"
      />
    </>
  )
}
Index.layout = (page: React.ReactNode) => <AdminLayout title="Hero slaydlar">{page}</AdminLayout>
export default Index
