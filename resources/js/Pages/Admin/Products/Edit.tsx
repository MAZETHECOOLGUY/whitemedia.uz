import { Head, Link, useForm } from '@inertiajs/react'
import { ColorField, FileField, FormSection, TextField, TextareaField, ToggleField } from '../../../Components/admin/Field'
import RepeaterField from '../../../Components/admin/RepeaterField'
import AdminLayout from '../../../Layouts/AdminLayout'
import type { ProductDetail } from '../../../site/types'

type Item = ProductDetail & { active?: boolean }

function Edit({ item }: { item: Item | null }) {
  const isEdit = !!item

  const { data, setData, post, processing, errors, transform } = useForm({
    _method: isEdit ? 'put' : 'post',
    slug: item?.slug ?? '',
    name: item?.name ?? '',
    tag: item?.tag ?? '',
    tag_bg: item?.tag_bg ?? '',
    tag_color: item?.tag_color ?? '',
    link_color: item?.link_color ?? '',
    description: item?.description ?? '',
    long_description: item?.long_description ?? '',
    composition: (item?.composition ?? []) as { name: string; dose: string; note?: string }[],
    usage: item?.usage ?? '',
    warnings: item?.warnings ?? '',
    sort: item?.sort ?? 0,
    active: item?.active ?? true,
    image: null as File | null,
  })

  transform((data) => ({ ...data, active: data.active ? 1 : 0 }))

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const url = isEdit ? `/admin/products/${item!.id}` : '/admin/products'
    post(url, { forceFormData: true })
  }

  return (
    <>
      <Head title={isEdit ? `${item!.name} — tahrirlash` : 'Yangi mahsulot'} />
      <form onSubmit={submit} className="admin-form" encType="multipart/form-data">
        <FormSection title="Asosiy">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <TextField label="Slug" value={data.slug} onChange={(v) => setData('slug', v)} error={errors.slug} required />
            <TextField label="Nomi" value={data.name} onChange={(v) => setData('name', v)} error={errors.name} required />
            <TextField label="Tag" value={data.tag} onChange={(v) => setData('tag', v)} />
            <TextField label="Tartib" type="number" value={data.sort} onChange={(v) => setData('sort', Number(v))} />
            <TextField label="Tag fon (CSS)" value={data.tag_bg} onChange={(v) => setData('tag_bg', v)} placeholder="rgba(123,182,97,.18)" />
            <TextField label="Tag rangi (CSS)" value={data.tag_color} onChange={(v) => setData('tag_color', v)} placeholder="var(--mint-dark)" />
            <TextField label="Havola rangi" value={data.link_color} onChange={(v) => setData('link_color', v)} placeholder="var(--mint-dark)" />
            <ToggleField label="Faol" value={data.active} onChange={(v) => setData('active', v)} />
          </div>
          <FileField label="Mahsulot rasmi" current={item?.image ?? null} onChange={(f) => setData('image', f)} />
        </FormSection>

        <FormSection title="Tavsiflar">
          <TextareaField label="Qisqa tavsif" value={data.description} onChange={(v) => setData('description', v)} rows={3} required error={errors.description} />
          <TextareaField label="Batafsil tavsif" value={data.long_description ?? ''} onChange={(v) => setData('long_description', v)} rows={6} />
        </FormSection>

        <FormSection title="Tarkib (composition)">
          <RepeaterField
            label="Tarkib"
            value={data.composition}
            onChange={(rows) => setData('composition', rows as typeof data.composition)}
            fields={[
              { name: 'name', label: 'Nomi' },
              { name: 'dose', label: 'Doza' },
              { name: 'note', label: 'Izoh' },
            ]}
          />
        </FormSection>

        <FormSection title="Qo'llanma">
          <TextareaField label="Qabul qilish tartibi" value={data.usage ?? ''} onChange={(v) => setData('usage', v)} rows={4} />
          <TextareaField label="Ogohlantirish" value={data.warnings ?? ''} onChange={(v) => setData('warnings', v)} rows={4} />
        </FormSection>

        <div className="admin-form-actions">
          <Link href="/admin/products" className="admin-btn-ghost">Bekor qilish</Link>
          <button type="submit" className="admin-btn-primary" disabled={processing}>
            {processing ? 'Saqlanmoqda…' : isEdit ? 'Saqlash' : "Qo'shish"}
          </button>
        </div>
      </form>
    </>
  )
}

Edit.layout = (page: React.ReactNode) => <AdminLayout title="Mahsulot tahrirlash">{page}</AdminLayout>

export default Edit
