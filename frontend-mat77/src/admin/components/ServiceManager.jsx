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
} from '@/admin/components/Fields.jsx'
import Modal, { ModalCancel, formSnapshot } from '@/admin/components/Modal.jsx'
import { emptyServiceForm, formToService, serviceToForm } from '@/admin/lib/serviceForm.js'
import { ServiceIcon } from '@/lib/icons.jsx'
import { servicePath } from '@/lib/pageRoutes.js'

export default function ServiceManager({ page, setPages, items, canEdit, saving, onSavePage, onSave, onDelete, showPage = true }) {
  const [form, setForm] = useState(null)
  const [mode, setMode] = useState(null)
  const [baseline, setBaseline] = useState('')
  const [loadError, setLoadError] = useState('')
  const disabled = !canEdit || mode === 'view'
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
      const { data } = await api(`/api/content/services/${item.id}`)
      show(serviceToForm(data), nextMode)
    } catch (err) {
      setLoadError(err.message)
      show(serviceToForm(item), nextMode)
    }
  }

  const create = () => {
    setLoadError('')
    show(emptyServiceForm(items.length + 1), 'edit')
  }

  const handleSave = async (event) => {
    event.preventDefault()
    const ok = await onSave(formToService(form))
    if (ok) close()
  }

  const handleDelete = async (item) => {
    if (!confirmDelete(item.name || 'this service')) return
    const ok = await onDelete(item.id)
    if (ok && form?.id === item.id) close()
  }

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
            This is the Wing North South listing page. Each organisation service below has its own public page. Create, open, update or remove them here.
          </p>
          <PageFields page={page} setPages={setPages} canEdit={canEdit} />
          {canEdit && <SaveButton saving={saving} />}
        </form>
      ) : null}

      <div className="bg-white border border-[#dce6df] p-5">
        <div className="flex items-center justify-between mb-3 gap-3">
          <div>
            <h2 className="font-semibold">Organisation services</h2>
            <p className="text-xs text-[#6b7c72] mt-1">{items.length} records · open one to read the full page before you edit it</p>
          </div>
          {canEdit && (
            <button type="button" className="h-9 px-3 text-sm bg-[#1a5c2a] text-white rounded-lg" onClick={create}>
              Add service
            </button>
          )}
        </div>
        {loadError && <p className="text-red-700 text-sm mb-3">{loadError}</p>}
        <div className="divide-y divide-[#edf2ef] border-y border-[#edf2ef]">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <ServiceIcon name={item.icon} size={18} />
                <div className="min-w-0">
                  <p className="truncate">{item.name}</p>
                  <p className="text-xs text-[#6b7c72]">
                    {item.slug} · {item.isActive === false ? 'hidden' : 'visible'} · order {item.sortOrder ?? '—'}
                  </p>
                </div>
              </div>
              <span className="flex gap-2 text-xs shrink-0">
                <button type="button" onClick={() => open(item, 'view')}>View</button>
                {canEdit && (
                  <>
                    <button type="button" onClick={() => open(item, 'edit')}>Edit</button>
                    <button type="button" className="text-[#9b2c2c]" onClick={() => handleDelete(item)}>Delete</button>
                  </>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Modal
        open={Boolean(form)}
        title={mode === 'view' ? 'View service' : form?.id ? 'Update service' : 'Create service'}
        subtitle={form?.name || 'Organisation service'}
        dirty={dirty}
        size="xl"
        onClose={close}
      >
        {form ? (
          <form onSubmit={handleSave} className="space-y-4">
            {form.slug ? (
              <p className="text-xs text-[#6b7c72]">
                Public page:{' '}
                <a className="underline" href={servicePath('north-south', form.slug)} target="_blank" rel="noreferrer">
                  {servicePath('north-south', form.slug)}
                </a>
              </p>
            ) : null}
            <Field label="Name" value={form.name} onChange={(name) => setForm({ ...form, name })} disabled={disabled} />
            <Field label="Short description (listing card only)" value={form.description} onChange={(description) => setForm({ ...form, description })} disabled={disabled} multiline rows={4} />
            <Field label="Page headline" value={form.headline} onChange={(headline) => setForm({ ...form, headline })} disabled={disabled} />
            <StructuredPageFields form={form} setForm={setForm} disabled={disabled} />
            <Field label="What you get (separate with | )" value={form.highlights} onChange={(highlights) => setForm({ ...form, highlights })} disabled={disabled} />
            <div className="grid sm:grid-cols-2 gap-3">
              <IconField value={form.icon} onChange={(icon) => setForm({ ...form, icon })} disabled={disabled} />
              <Field label="Order" value={form.sortOrder} onChange={(sortOrder) => setForm({ ...form, sortOrder })} disabled={disabled} />
            </div>
            <MediaField label="Image (optional)" value={form.imageUrl} accept="image/*" onChange={(imageUrl) => setForm({ ...form, imageUrl })} disabled={disabled} />
            <VisibilityField item={form} onChange={(isActive) => setForm({ ...form, isActive })} disabled={disabled} />
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <ModalCancel dirty={dirty} onClick={close} />
              {mode === 'view' && canEdit && (
                <button type="button" className="h-10 px-4 border border-[#dce6df] text-sm rounded-lg" onClick={() => { setMode('edit'); setBaseline(formSnapshot(form)) }}>
                  Edit this record
                </button>
              )}
              {canEdit && mode !== 'view' && <SaveButton saving={saving} label={form.id ? 'Update service' : 'Create service'} />}
            </div>
          </form>
        ) : null}
      </Modal>
    </div>
  )
}
