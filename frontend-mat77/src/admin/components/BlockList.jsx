import { useState } from 'react'
import { confirmDelete, Field, SaveButton } from '@/admin/components/Fields.jsx'
import Modal, { ModalCancel, formSnapshot } from '@/admin/components/Modal.jsx'

function blankFor(kind) {
  if (kind === 'faqs') return { q: '', a: '' }
  if (kind === 'steps') return { step: '', title: '', body: '' }
  if (kind === 'lines') return { text: '' }
  if (kind === 'points') return { wing: 'north-south', kicker: '', title: '', body: '', points: '' }
  return { title: '', body: '' }
}

function labelFor(kind, item, index) {
  if (kind === 'faqs') return item.q || `Question ${index + 1}`
  if (kind === 'lines') return item.text || `Line ${index + 1}`
  if (kind === 'steps') return `${item.step || String(index + 1).padStart(2, '0')} · ${item.title || 'Untitled'}`
  return item.title || `Item ${index + 1}`
}

export default function BlockList({ title, help, items, onChange, canEdit, kind = 'cards' }) {
  const [mode, setMode] = useState(null)
  const [form, setForm] = useState(null)
  const [index, setIndex] = useState(-1)
  const [baseline, setBaseline] = useState('')
  const disabled = !canEdit || mode === 'view'
  const list = Array.isArray(items) ? items : []
  const dirty = Boolean(form) && mode !== 'view' && formSnapshot(form) !== baseline

  const close = () => {
    setForm(null)
    setMode(null)
    setIndex(-1)
    setBaseline('')
  }

  const show = (next, at, nextMode) => {
    setForm(next)
    setIndex(at)
    setMode(nextMode)
    setBaseline(formSnapshot(next))
  }

  const open = (item, at, nextMode) => {
    const next = kind === 'lines' && typeof item === 'string' ? { text: item } : kind === 'points' ? { ...item, points: (item.points || []).join('\n') } : { ...item }
    show(next, at, nextMode)
  }

  const create = () => {
    show(blankFor(kind), -1, 'edit')
  }

  const persist = (nextList) => {
    if (kind === 'lines') onChange(nextList.map((item) => (typeof item === 'string' ? item : item.text)).filter((line) => String(line || '').trim()))
    else if (kind === 'points') onChange(nextList.map((item) => ({ ...item, points: Array.isArray(item.points) ? item.points : String(item.points || '').split('\n').map((line) => line.trim()).filter(Boolean) })))
    else onChange(nextList)
  }

  const save = (event) => {
    event.preventDefault()
    const payload = kind === 'lines' ? form : kind === 'points' ? { ...form, points: String(form.points || '').split('\n').map((line) => line.trim()).filter(Boolean) } : form
    const next = [...list]
    if (index >= 0) next[index] = payload
    else next.push(payload)
    persist(next)
    close()
  }

  const remove = (at, item) => {
    if (!confirmDelete(labelFor(kind, kind === 'lines' ? { text: item } : item, at))) return
    persist(list.filter((_, current) => current !== at))
    if (index === at) close()
  }

  return (
    <div className="bg-white border border-[#dce6df] p-5">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div>
          <h2 className="font-semibold">{title}</h2>
          {help ? <p className="text-xs text-[#6b7c72] mt-1">{help}</p> : null}
        </div>
        {canEdit && (
          <button type="button" className="h-9 px-3 text-sm bg-[#1a5c2a] text-white rounded-lg" onClick={create}>
            Add
          </button>
        )}
      </div>
      <div className="divide-y divide-[#edf2ef] border-y border-[#edf2ef]">
        {list.map((item, at) => (
          <div key={`${labelFor(kind, kind === 'lines' ? { text: item } : item, at)}-${at}`} className="flex items-center justify-between gap-3 py-3">
            <span className="text-sm min-w-0 truncate">{labelFor(kind, kind === 'lines' ? { text: item } : item, at)}</span>
            <span className="flex gap-2 text-xs shrink-0">
              <button type="button" onClick={() => open(item, at, 'view')}>View</button>
              {canEdit && (
                <>
                  <button type="button" onClick={() => open(item, at, 'edit')}>Edit</button>
                  <button type="button" className="text-[#9b2c2c]" onClick={() => remove(at, item)}>Delete</button>
                </>
              )}
            </span>
          </div>
        ))}
        {!list.length && <p className="text-sm text-[#6b7c72] py-3">Nothing here yet.</p>}
      </div>
      <Modal
        open={Boolean(form)}
        title={mode === 'view' ? `View ${title}` : index >= 0 ? `Update ${title}` : `Add to ${title}`}
        dirty={dirty}
        size="lg"
        onClose={close}
      >
        {form ? (
          <form className="space-y-3" onSubmit={save}>
            {kind === 'faqs' && (
              <>
                <Field label="Question" value={form.q} onChange={(q) => setForm({ ...form, q })} disabled={disabled} />
                <Field label="Answer" value={form.a} onChange={(a) => setForm({ ...form, a })} disabled={disabled} multiline rows={5} />
              </>
            )}
            {kind === 'lines' && (
              <Field label="Line" value={form.text} onChange={(text) => setForm({ ...form, text })} disabled={disabled} multiline rows={3} />
            )}
            {kind === 'steps' && (
              <>
                <Field label="Step number" value={form.step} onChange={(step) => setForm({ ...form, step })} disabled={disabled} />
                <Field label="Title" value={form.title} onChange={(title) => setForm({ ...form, title })} disabled={disabled} />
                <Field label="Body" value={form.body} onChange={(body) => setForm({ ...form, body })} disabled={disabled} multiline rows={4} />
              </>
            )}
            {kind === 'points' && (
              <>
                <Field label="Wing id (north-south or south-north)" value={form.wing} onChange={(wing) => setForm({ ...form, wing })} disabled={disabled} />
                <Field label="Kicker" value={form.kicker} onChange={(kicker) => setForm({ ...form, kicker })} disabled={disabled} />
                <Field label="Title" value={form.title} onChange={(title) => setForm({ ...form, title })} disabled={disabled} />
                <Field label="Body" value={form.body} onChange={(body) => setForm({ ...form, body })} disabled={disabled} multiline rows={4} />
                <Field label="Points (one per line)" value={form.points} onChange={(points) => setForm({ ...form, points })} disabled={disabled} multiline rows={4} />
              </>
            )}
            {kind === 'cards' && (
              <>
                <Field label="Title" value={form.title} onChange={(title) => setForm({ ...form, title })} disabled={disabled} />
                <Field label="Body" value={form.body} onChange={(body) => setForm({ ...form, body })} disabled={disabled} multiline rows={5} />
              </>
            )}
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <ModalCancel dirty={dirty} onClick={close} />
              {mode === 'view' && canEdit && (
                <button type="button" className="h-10 px-4 border border-[#dce6df] text-[#14241a] text-sm rounded-lg" onClick={() => { setMode('edit'); setBaseline(formSnapshot(form)) }}>
                  Edit this record
                </button>
              )}
              {canEdit && mode !== 'view' && <SaveButton saving={false} label={index >= 0 ? 'Update item' : 'Create item'} />}
            </div>
          </form>
        ) : null}
      </Modal>
    </div>
  )
}
