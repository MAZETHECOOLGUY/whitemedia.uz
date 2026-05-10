import { Head, Link, useForm } from '@inertiajs/react'
import { ColorField, FormSection, TextField, ToggleField } from '../../../Components/admin/Field'
import AdminLayout from '../../../Layouts/AdminLayout'
import type { VideoItem } from '../../../site/types'

type Item = VideoItem & { active?: boolean }

function Edit({ item }: { item: Item | null }) {
  const isEdit = !!item
  const { data, setData, post, processing, errors, transform } = useForm({
    _method: isEdit ? 'put' : 'post',
    tag: item?.tag ?? '',
    title: item?.title ?? '',
    duration: item?.duration ?? '0:30',
    gradient_from: item?.gradient_from ?? '#FFD2B8',
    gradient_to: item?.gradient_to ?? '#F4A07A',
    url: item?.url ?? '',
    sort: item?.sort ?? 0,
    active: item?.active ?? true,
  })
  transform((d) => ({ ...d, active: d.active ? 1 : 0 }))

  function submit(e: React.FormEvent) {
    e.preventDefault()
    post(isEdit ? `/admin/video-items/${item!.id}` : '/admin/video-items')
  }

  return (
    <>
      <Head title={isEdit ? 'Video' : 'Yangi video'} />
      <form onSubmit={submit} className="admin-form">
        <FormSection title="Video">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <TextField label="Yorliq" value={data.tag} onChange={(v) => setData('tag', v)} required error={errors.tag} />
            <TextField label="Davomiyligi" value={data.duration} onChange={(v) => setData('duration', v)} placeholder="0:42" required />
          </div>
          <TextField label="Sarlavha" value={data.title} onChange={(v) => setData('title', v)} required error={errors.title} />
          <TextField label="Video havolasi" value={data.url ?? ''} onChange={(v) => setData('url', v)} placeholder="https://youtube.com/..." />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <ColorField label="Gradient (boshlanishi)" value={data.gradient_from} onChange={(v) => setData('gradient_from', v)} />
            <ColorField label="Gradient (tugashi)" value={data.gradient_to} onChange={(v) => setData('gradient_to', v)} />
          </div>
          <div style={{ height: 80, borderRadius: 12, background: `linear-gradient(135deg,${data.gradient_from},${data.gradient_to})` }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <TextField label="Tartib" type="number" value={data.sort} onChange={(v) => setData('sort', Number(v))} />
            <ToggleField label="Faol" value={data.active} onChange={(v) => setData('active', v)} />
          </div>
        </FormSection>
        <div className="admin-form-actions">
          <Link href="/admin/video-items" className="admin-btn-ghost">Bekor qilish</Link>
          <button type="submit" className="admin-btn-primary" disabled={processing}>{processing ? 'Saqlanmoqda…' : 'Saqlash'}</button>
        </div>
      </form>
    </>
  )
}
Edit.layout = (page: React.ReactNode) => <AdminLayout title="Video">{page}</AdminLayout>
export default Edit
