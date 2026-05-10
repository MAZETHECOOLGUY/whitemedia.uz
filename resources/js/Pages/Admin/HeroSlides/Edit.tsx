import { Head, Link, useForm } from '@inertiajs/react'
import { FileField, FormSection, TextField, TextareaField, ToggleField } from '../../../Components/admin/Field'
import RepeaterField from '../../../Components/admin/RepeaterField'
import AdminLayout from '../../../Layouts/AdminLayout'
import type { HeroSlideApi } from '../../../site/types'

type Item = HeroSlideApi & { active?: boolean }

function Edit({ item }: { item: Item | null }) {
  const isEdit = !!item
  const { data, setData, post, processing, errors, transform } = useForm({
    _method: isEdit ? 'put' : 'post',
    product_slug: item?.product_slug ?? '',
    pill: item?.pill ?? '',
    title_before: item?.title_before ?? '',
    highlight1: item?.highlight1 ?? '',
    middle: item?.middle ?? '',
    highlight2: item?.highlight2 ?? '',
    title_after: item?.title_after ?? '',
    description: item?.description ?? '',
    badges: (item?.badges ?? []) as { icon: string; strong: string; small: string }[],
    cta_label: item?.cta_label ?? 'Buyurtma berish',
    sort: item?.sort ?? 0,
    active: item?.active ?? true,
    image: null as File | null,
  })
  transform((d) => ({ ...d, active: d.active ? 1 : 0 }))

  function submit(e: React.FormEvent) {
    e.preventDefault()
    post(isEdit ? `/admin/hero-slides/${item!.id}` : '/admin/hero-slides', { forceFormData: true })
  }

  return (
    <>
      <Head title={isEdit ? 'Hero slayd' : 'Yangi slayd'} />
      <form onSubmit={submit} className="admin-form" encType="multipart/form-data">
        <FormSection title="Asosiy">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <TextField label="Mahsulot slug" value={data.product_slug ?? ''} onChange={(v) => setData('product_slug', v)} placeholder="actimed-kids" />
            <TextField label="Pill / yorliq" value={data.pill} onChange={(v) => setData('pill', v)} required error={errors.pill} />
            <TextField label="CTA matni" value={data.cta_label} onChange={(v) => setData('cta_label', v)} />
            <TextField label="Tartib" type="number" value={data.sort} onChange={(v) => setData('sort', Number(v))} />
          </div>
          <FileField label="Rasm" current={item?.image ?? null} onChange={(f) => setData('image', f)} />
          <ToggleField label="Faol" value={data.active} onChange={(v) => setData('active', v)} />
        </FormSection>

        <FormSection title="Sarlavha qismlari">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <TextField label="Boshlanish" value={data.title_before ?? ''} onChange={(v) => setData('title_before', v)} />
            <TextField label="Olov rangli (peach)" value={data.highlight1 ?? ''} onChange={(v) => setData('highlight1', v)} />
            <TextField label="O'rta" value={data.middle ?? ''} onChange={(v) => setData('middle', v)} />
            <TextField label="Yashil rangli (mint)" value={data.highlight2 ?? ''} onChange={(v) => setData('highlight2', v)} />
            <TextField label="Yakun" value={data.title_after ?? ''} onChange={(v) => setData('title_after', v)} />
          </div>
        </FormSection>

        <FormSection title="Tavsif">
          <TextareaField label="Tavsif" value={data.description} onChange={(v) => setData('description', v)} rows={4} required error={errors.description} />
        </FormSection>

        <FormSection title="Suzuvchi yorliqlar (3 ta gacha)">
          <RepeaterField
            label="Yorliqlar"
            value={data.badges as unknown as Record<string, string>[]}
            onChange={(rows) => setData('badges', rows as typeof data.badges)}
            fields={[
              { name: 'icon', label: 'Emoji' },
              { name: 'strong', label: 'Qalin matn' },
              { name: 'small', label: 'Kichik matn' },
            ]}
          />
        </FormSection>

        <div className="admin-form-actions">
          <Link href="/admin/hero-slides" className="admin-btn-ghost">Bekor qilish</Link>
          <button type="submit" className="admin-btn-primary" disabled={processing}>{processing ? 'Saqlanmoqda…' : 'Saqlash'}</button>
        </div>
      </form>
    </>
  )
}
Edit.layout = (page: React.ReactNode) => <AdminLayout title="Hero slayd">{page}</AdminLayout>
export default Edit
