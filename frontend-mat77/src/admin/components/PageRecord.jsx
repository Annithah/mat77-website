import { useEffect, useState } from 'react'
import { api } from '@/admin/lib/api.js'
import { Field, MediaField, SaveButton } from '@/admin/components/Fields.jsx'
import Modal, { ModalCancel, formSnapshot } from '@/admin/components/Modal.jsx'

export default function PageRecord({ slug, setPages, canEdit, saving, onSave, description, publicPath }) {
  const [record, setRecord] = useState(null)
  const [mode, setMode] = useState(null)
  const [error, setError] = useState('')
  const [baseline, setBaseline] = useState('')
  const disabled = !canEdit || mode === 'view'
  const dirty = Boolean(record) && mode === 'edit' && formSnapshot(record) !== baseline

  const loadOne = async () => {
    const { data } = await api(`/api/content/pages/${slug}`)
    setRecord(data)
    setPages((current) => {
      const exists = current.some((item) => item.slug === slug)
      if (!exists) return [...current, data]
      return current.map((item) => (item.slug === slug ? { ...item, ...data } : item))
    })
    return data
  }

  useEffect(() => {
    setMode(null)
    loadOne().catch((err) => setError(err.message))
  }, [slug])

  const open = (nextMode) => {
    setMode(nextMode)
    setBaseline(formSnapshot(record))
    setError('')
  }

  const close = () => {
    const wasEdit = mode === 'edit'
    setMode(null)
    if (wasEdit) loadOne().catch((err) => setError(err.message))
  }

  const save = async (event) => {
    event.preventDefault()
    const ok = await onSave({
      title: record.title,
      eyebrow: record.eyebrow,
      headline: record.headline,
      body: record.body,
      imageUrl: record.imageUrl || '',
      videoUrl: record.videoUrl || '',
    })
    if (ok) {
      await loadOne().catch(() => {})
      setMode(null)
    }
  }

  if (!record && error) return <p className="text-red-700 text-sm">{error}</p>
  if (!record) return <p className="text-sm text-[#6b7c72]">Loading this page…</p>

  return (
    <div className="bg-white border border-[#dce6df] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#6b7c72]">Page record</p>
          <h2 className="font-semibold mt-1">{record.title || slug}</h2>
          {description ? <p className="text-sm text-[#6b7c72] mt-2">{description}</p> : null}
          {publicPath ? (
            <p className="text-xs text-[#6b7c72] mt-1">
              Public page:{' '}
              <a className="underline" href={publicPath} target="_blank" rel="noreferrer">
                {publicPath}
              </a>
            </p>
          ) : null}
        </div>
        <div className="flex gap-2">
          <button type="button" className="h-9 px-3 text-sm border border-[#dce6df] rounded-lg" onClick={() => open('view')}>
            View
          </button>
          {canEdit && (
            <button type="button" className="h-9 px-3 text-sm bg-[#1a5c2a] text-white rounded-lg" onClick={() => open('edit')}>
              Edit
            </button>
          )}
        </div>
      </div>

      <Modal
        open={Boolean(mode)}
        title={mode === 'view' ? `View ${record.title || slug}` : `Update ${record.title || slug}`}
        dirty={dirty}
        size="xl"
        onClose={close}
      >
        <form onSubmit={save} className="space-y-4">
          {error ? <p className="text-red-700 text-sm">{error}</p> : null}
          <Field label="Section label" value={record.title} onChange={(title) => setRecord({ ...record, title })} disabled={disabled} />
          <Field label="Eyebrow" value={record.eyebrow} onChange={(eyebrow) => setRecord({ ...record, eyebrow })} disabled={disabled} />
          <Field label="Headline (use | for a line break)" value={record.headline} onChange={(headline) => setRecord({ ...record, headline })} disabled={disabled} />
          <Field
            label="Opening and story"
            help="The first paragraph is the hero. Everything after a blank line is the rest of the page story."
            value={record.body}
            onChange={(body) => setRecord({ ...record, body })}
            disabled={disabled}
            multiline
            rows={14}
          />
          <MediaField label="Page image (optional)" value={record.imageUrl} accept="image/*" onChange={(imageUrl) => setRecord({ ...record, imageUrl })} disabled={disabled} />
          <MediaField label="Page video (optional)" value={record.videoUrl} accept="video/mp4,video/webm" onChange={(videoUrl) => setRecord({ ...record, videoUrl })} disabled={disabled} />
          <div className="flex flex-wrap justify-end gap-2 pt-2">
            <ModalCancel dirty={dirty} onClick={close} />
            {mode === 'view' && canEdit && (
              <button
                type="button"
                className="h-10 px-4 border border-[#dce6df] text-sm rounded-lg"
                onClick={() => {
                  setMode('edit')
                  setBaseline(formSnapshot(record))
                }}
              >
                Edit this record
              </button>
            )}
            {canEdit && mode !== 'view' && <SaveButton saving={saving} label="Update page" />}
          </div>
        </form>
      </Modal>
    </div>
  )
}
