import { Head } from '@inertiajs/react'
import DataTable from '../../../Components/admin/DataTable'
import AdminLayout from '../../../Layouts/AdminLayout'
import { resolveImage } from '../../../site/resolve-image'
import type { Product } from '../../../site/types'

type Item = Product & { active: boolean }

function Index({ items }: { items: Item[] }) {
  return (
    <>
      <Head title="Mahsulotlar" />
      <DataTable<Item>
        rows={items}
        cols={[
          { key: 'sort', label: '#', render: (r) => r.sort, align: 'center' },
          {
            key: 'image',
            label: 'Rasm',
            render: (r) => r.image ? <img className="admin-img-thumb" src={resolveImage(r.image) ?? ''} alt="" /> : <span className="admin-empty">—</span>,
          },
          { key: 'name', label: 'Nomi', render: (r) => <strong>{r.name}</strong> },
          { key: 'slug', label: 'Slug', render: (r) => <code style={{ fontSize: '.82rem' }}>{r.slug}</code> },
          { key: 'tag', label: 'Tag', render: (r) => r.tag ?? '—' },
          {
            key: 'active',
            label: 'Faol',
            render: (r) => <span className={`admin-badge ${r.active ? 'admin-badge-ok' : 'admin-badge-off'}`}>{r.active ? "Ha" : "Yo'q"}</span>,
          },
        ]}
        editHref={(r) => `/admin/products/${r.id}/edit`}
        destroyHref={(r) => `/admin/products/${r.id}`}
        createHref="/admin/products/create"
      />
    </>
  )
}

Index.layout = (page: React.ReactNode) => <AdminLayout title="Mahsulotlar">{page}</AdminLayout>

export default Index
