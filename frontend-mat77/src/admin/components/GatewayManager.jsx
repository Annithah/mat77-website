import { useState } from 'react'
import { api } from '@/admin/lib/api.js'
import {
  confirmDelete,
  Field,
  IconField,
  MediaField,
  PageFields,
  SaveButton,
  StructuredPageFields,
  VisibilityField,
  iconNames,
} from '@/admin/components/Fields.jsx'
import Modal, { ModalCancel, formSnapshot } from '@/admin/components/Modal.jsx'
import { emptyGatewayForm, formToGateway, gatewayToForm } from '@/admin/lib/serviceForm.js'
import { ServiceIcon } from '@/lib/icons.jsx'
import { slugify } from '@/lib/paragraphs.js'
import { servicePath } from '@/lib/pageRoutes.js'

const groups = [
  ['support', 'Services visitors can open'],
  ['process', 'Process steps'],
  ['why', 'Why choose us'],
]

export default function GatewayManager({ page, gateway, setPages, canEdit, saving, onSavePage, onSave, onDelete, showPage = true, kinds }) {
  const [form, setForm] = useState(null)
  const [mode, setMode] = useState(null)
  const [baseline, setBaseline] = useState('')
  const [loadError, setLoadError] = useState('')
  const disabled = !canEdit || mode === 'view'
  const isSupport = form?.kind === 'support'
  const dirty = Boolean(form) && mode !== 'view' && formSnapshot(form) !== baseline

  const close = () => {
    setForm(null)
    setMode(null)
    setBaseline('')
    setLoadError('')
  }

  const show = (data, nextMode) => {
    setForm(data)
    setMode(nextMode)
    setBaseline(formSnapshot(data))
  }

  const open = async (item, nextMode) => {
    setLoadError('')
    try {
      const { data } = await api(`/api/content/gateway/${item.id}`)
      show(gatewayToForm(data), nextMode)
    } catch (err) {
      setLoadError(err.message)
      show(gatewayToForm(item), nextMode)
    }
  }

  const create = (kind) => {
    setLoadError('')
    show(emptyGatewayForm(kind, (gateway[kind] || []).length + 1), 'edit')
  }

  const handleSave = async (event) => {
    event.preventDefault()
    const ok = await onSave(formToGateway(form))
    if (ok) close()
  }

  const handleDelete = async (item) => {
    if (!confirmDelete(item.title || 'this item')) return
    const ok = await onDelete(item.id)
    if (ok && form?.id === item.id) close()
  }

  const visibleGroups = kinds ? groups.filter(([kind]) => kinds.includes(kind)) : groups

  return (
    <div className="space-y-4">
      {showPage ? (
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSavePage()
        }}
        className="bg-white border border-[#dce6df] p-5 space-y-4"
      >
        <p className="text-sm text-[#6b7c72]">
          This is the Wing South North page. The first list becomes clickable service pages. Create, open, update or remove each record here.
        </p>
        <PageFields page={page} setPages={setPages} canEdit={canEdit} />
        {canEdit && <SaveButton saving={saving} />}
      </form>
      ) : null}

      {visibleGroups.map(([kind, label]) => (
        <div key={kind} className="bg-white border border-[#dce6df] p-5">
          <div className="flex items-center justify-between mb-3 gap-3">
            <div>
              <h2 className="font-semibold">{label}</h2>
              <p className="text-xs text-[#6b7c72] mt-1">{(gateway[kind] || []).length} records</p>
            </div>
            {canEdit && (
              <button type="button" className="h-9 px-3 text-sm bg-[#1a5c2a] text-white" onClick={() => create(kind)}>
                Add
              </button>
            )}
          </div>
          <div className="divide-y divide-[#edf2ef] border-y border-[#edf2ef]">
            {(gateway[kind] || []).map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <ServiceIcon name={item.icon} size={18} />
                  <div className="min-w-0">
                    <p className="truncate">
                      {item.stepNumber ? `${item.stepNumber} · ` : ''}
                      {item.title}
                    </p>
                    <p className="text-xs text-[#6b7c72]">
                      {item.isActive === false ? 'hidden' : 'visible'} · order {item.sortOrder ?? '—'}
                    </p>
                  </div>
                </div>
                <span className="flex gap-2 text-xs shrink-0">
                  <button type="button" onClick={() => open(item, 'view')}>
                    View
                  </button>
                  {canEdit && (
                    <>
                      <button type="button" onClick={() => open(item, 'edit')}>
                        Edit
                      </button>
                      <button type="button" className="text-[#9b2c2c]" onClick={() => handleDelete(item)}>
                        Delete
                      </button>
                    </>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}

      {loadError && <p className="text-red-700 text-sm">{loadError}</p>}

      <Modal
        open={Boolean(form)}
        title={mode === 'view' ? 'View item' : form?.id ? 'Update item' : 'Create item'}
        subtitle={form ? `${form.title || 'South North item'} · ${form.kind}` : ''}
        dirty={dirty}
        size="xl"
        onClose={close}
      >
        {form ? (
          <form onSubmit={handleSave} className="space-y-4">
            {isSupport && form.title ? (
              <p className="text-xs text-[#6b7c72]">
                Public page:{' '}
                <a className="underline" href={servicePath('south-north', slugify(form.title))} target="_blank" rel="noreferrer">
                  {servicePath('south-north', slugify(form.title))}
                </a>
              </p>
            ) : null}
            <Field label="Title" value={form.title} onChange={(title) => setForm({ ...form, title })} disabled={disabled} />
            {isSupport ? (
              <StructuredPageFields form={form} setForm={setForm} disabled={disabled} showCard />
            ) : (
              <Field label="Description" value={form.intro} onChange={(intro) => setForm({ ...form, intro })} disabled={disabled} multiline rows={8} />
            )}
            <div className="grid sm:grid-cols-2 gap-3">
              <IconField value={form.icon} onChange={(icon) => setForm({ ...form, icon })} disabled={disabled} names={iconNames} />
              <Field label="Order" value={form.sortOrder} onChange={(sortOrder) => setForm({ ...form, sortOrder })} disabled={disabled} />
            </div>
            {form.kind === 'process' && (
              <Field label="Step number" value={form.stepNumber} onChange={(stepNumber) => setForm({ ...form, stepNumber })} disabled={disabled} />
            )}
            <MediaField label="Image (optional)" value={form.imageUrl} accept="image/*" onChange={(imageUrl) => setForm({ ...form, imageUrl })} disabled={disabled} />
            <VisibilityField item={form} onChange={(isActive) => setForm({ ...form, isActive })} disabled={disabled} />
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <ModalCancel dirty={dirty} onClick={close} />
              {mode === 'view' && canEdit && (
                <button type="button" className="h-10 px-4 border border-[#dce6df] text-sm rounded-lg" onClick={() => { setMode('edit'); setBaseline(formSnapshot(form)) }}>
                  Edit this record
                </button>
              )}
              {canEdit && mode !== 'view' && <SaveButton saving={saving} label={form.id ? 'Update item' : 'Create item'} />}
            </div>
          </form>
        ) : null}
      </Modal>
    </div>
  )
}
