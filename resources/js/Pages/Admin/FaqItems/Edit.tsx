import { Head, Link, useForm } from '@inertiajs/react'
import { FormSection, TextField, TextareaField, ToggleField } from '../../../Components/admin/Field'
import AdminLayout from '../../../Layouts/AdminLayout'
import type { FaqItem } from '../../../site/types'

type Item = FaqItem & { active?: boolean }

function Edit({ item }: { item: Item | null }) {
  const isEdit = !!item
  const { data, setData, post, processing, errors, transform } = useForm({
    _method: isEdit ? 'put' : 'post',
    question: item?.question ?? '',
    answer: item?.answer ?? '',
    sort: item?.sort ?? 0,
    active: item?.active ?? true,
  })
  transform((d) => ({ ...d, active: d.active ? 1 : 0 }))

  function submit(e: React.FormEvent) {
    e.preventDefault()
    post(isEdit ? `/admin/faq-items/${item!.id}` : '/admin/faq-items')
  }

  return (
    <>
      <Head title={isEdit ? 'FAQ tahrirlash' : "Yangi FAQ"} />
      <form onSubmit={submit} className="admin-form">
        <FormSection title="FAQ">
          <TextField label="Savol" value={data.question} onChange={(v) => setData('question', v)} required error={errors.question} />
          <TextareaField label="Javob" value={data.answer} onChange={(v) => setData('answer', v)} rows={4} required error={errors.answer} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <TextField label="Tartib" type="number" value={data.sort} onChange={(v) => setData('sort', Number(v))} />
            <ToggleField label="Faol" value={data.active} onChange={(v) => setData('active', v)} />
          </div>
        </FormSection>
        <div className="admin-form-actions">
          <Link href="/admin/faq-items" className="admin-btn-ghost">Bekor qilish</Link>
          <button type="submit" className="admin-btn-primary" disabled={processing}>{processing ? 'Saqlanmoqda…' : 'Saqlash'}</button>
        </div>
      </form>
    </>
  )
}
Edit.layout = (page: React.ReactNode) => <AdminLayout title="FAQ tahrirlash">{page}</AdminLayout>
export default Edit
