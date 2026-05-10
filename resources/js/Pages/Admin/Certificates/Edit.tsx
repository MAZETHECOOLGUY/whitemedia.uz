import { Head, Link, useForm } from '@inertiajs/react'
import { FileField, FormSection, TextField, ToggleField } from '../../../Components/admin/Field'
import AdminLayout from '../../../Layouts/AdminLayout'
import type { Certificate } from '../../../site/types'

type Item = Certificate & { active?: boolean }

function Edit({ item }: { item: Item | null }) {
  const isEdit = !!item
  const { data, setData, post, processing, errors, transform } = useForm({
    _method: isEdit ? 'put' : 'post',
    mark: item?.mark ?? '✓',
    title: item?.title ?? '',
    subtitle: item?.subtitle ?? '',
    sort: item?.sort ?? 0,
    active: item?.active ?? true,
    file: null as File | null,
  })
  transform((d) => ({ ...d, active: d.active ? 1 : 0 }))

  function submit(e: React.FormEvent) {
    e.preventDefault()
    post(isEdit ? `/admin/certificates/${item!.id}` : '/admin/certificates', { forceFormData: true })
  }

  return (
    <>
      <Head title={isEdit ? 'Sertifikat' : 'Yangi sertifikat'} />
      <form onSubmit={submit} className="admin-form" encType="multipart/form-data">
        <FormSection title="Sertifikat">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 14 }}>
            <TextField label="Belgi (✓ ★ ⚛︎)" value={data.mark} onChange={(v) => setData('mark', v)} required error={errors.mark} />
            <TextField label="Sarlavha" value={data.title} onChange={(v) => setData('title', v)} required error={errors.title} />
          </div>
          <TextField label="Izoh" value={data.subtitle ?? ''} onChange={(v) => setData('subtitle', v)} />
          <FileField label="Fayl (PDF / rasm)" current={item?.file ?? null} onChange={(f) => setData('file', f)} accept="application/pdf,image/*" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <TextField label="Tartib" type="number" value={data.sort} onChange={(v) => setData('sort', Number(v))} />
            <ToggleField label="Faol" value={data.active} onChange={(v) => setData('active', v)} />
          </div>
        </FormSection>
        <div className="admin-form-actions">
          <Link href="/admin/certificates" className="admin-btn-ghost">Bekor qilish</Link>
          <button type="submit" className="admin-btn-primary" disabled={processing}>{processing ? 'Saqlanmoqda…' : 'Saqlash'}</button>
        </div>
      </form>
    </>
  )
}
Edit.layout = (page: React.ReactNode) => <AdminLayout title="Sertifikat">{page}</AdminLayout>
export default Edit
