import { Head, Link, useForm } from '@inertiajs/react'
import { ColorField, FormSection, TextField, TextareaField, ToggleField } from '../../../Components/admin/Field'
import AdminLayout from '../../../Layouts/AdminLayout'
import type { Review } from '../../../site/types'

type Item = Review & { active?: boolean }

function Edit({ item }: { item: Item | null }) {
  const isEdit = !!item
  const { data, setData, post, processing, errors, transform } = useForm({
    _method: isEdit ? 'put' : 'post',
    initials: item?.initials ?? '',
    name: item?.name ?? '',
    role: item?.role ?? '',
    city: item?.city ?? '',
    avatar_color: item?.avatar_color ?? '#FFD2B8',
    stars: item?.stars ?? 5,
    content: item?.content ?? '',
    sort: item?.sort ?? 0,
    active: item?.active ?? true,
  })
  transform((d) => ({ ...d, active: d.active ? 1 : 0 }))

  function submit(e: React.FormEvent) {
    e.preventDefault()
    post(isEdit ? `/admin/reviews/${item!.id}` : '/admin/reviews')
  }

  return (
    <>
      <Head title={isEdit ? 'Sharh tahrirlash' : "Yangi sharh"} />
      <form onSubmit={submit} className="admin-form">
        <FormSection title="Sharh">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <TextField label="Inisiallar" value={data.initials} onChange={(v) => setData('initials', v)} required error={errors.initials} />
            <TextField label="Ism" value={data.name} onChange={(v) => setData('name', v)} required error={errors.name} />
            <TextField label="Roli" value={data.role ?? ''} onChange={(v) => setData('role', v)} placeholder="Mijoz / Ona / Ota" />
            <TextField label="Shahar" value={data.city ?? ''} onChange={(v) => setData('city', v)} />
            <ColorField label="Avatar rangi" value={data.avatar_color} onChange={(v) => setData('avatar_color', v)} />
            <TextField label="Reyting (1-5)" type="number" value={data.stars} onChange={(v) => setData('stars', Number(v))} />
          </div>
          <TextareaField label="Matn" value={data.content} onChange={(v) => setData('content', v)} rows={4} required error={errors.content} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <TextField label="Tartib" type="number" value={data.sort} onChange={(v) => setData('sort', Number(v))} />
            <ToggleField label="Faol" value={data.active} onChange={(v) => setData('active', v)} />
          </div>
        </FormSection>
        <div className="admin-form-actions">
          <Link href="/admin/reviews" className="admin-btn-ghost">Bekor qilish</Link>
          <button type="submit" className="admin-btn-primary" disabled={processing}>{processing ? 'Saqlanmoqda…' : 'Saqlash'}</button>
        </div>
      </form>
    </>
  )
}
Edit.layout = (page: React.ReactNode) => <AdminLayout title="Sharh">{page}</AdminLayout>
export default Edit
