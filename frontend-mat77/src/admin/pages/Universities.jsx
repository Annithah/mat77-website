import { useEffect, useState } from 'react'
import { api } from '@/admin/lib/api.js'
import { statusClass } from '@/admin/lib/format.js'
import { useAuth } from '@/admin/context/Auth.jsx'
import { confirmDelete, Field, SaveButton } from '@/admin/components/Fields.jsx'
import Modal, { ModalCancel, formSnapshot } from '@/admin/components/Modal.jsx'

const emptyUni = {
  name: '',
  country: '',
  city: '',
  websiteUrl: '',
  contactName: '',
  contactEmail: '',
  partnershipStatus: 'pending',
  programsCount: 0,
  studentsPlaced: 0,
  notes: '',
}

export default function Universities() {
  const { user } = useAuth()
  const canEdit = user?.role !== 'viewer'
  const [universities, setUniversities] = useState([])
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState(null)
  const [mode, setMode] = useState(null)
  const [baseline, setBaseline] = useState('')
  const disabled = !canEdit || mode === 'view'
  const dirty = Boolean(form) && mode !== 'view' && formSnapshot(form) !== baseline

  const load = () => {
    api('/api/universities?limit=100')
      .then(({ data }) => {
        setUniversities(data || [])
        setError('')
      })
      .catch((err) => setError(err.message))
  }

  useEffect(() => {
    load()
  }, [])

  const close = () => {
    setForm(null)
    setMode(null)
    setBaseline('')
  }

  const show = (record, nextMode) => {
    setForm(record)
    setMode(nextMode)
    setBaseline(formSnapshot(record))
  }

  const open = async (item, nextMode) => {
    try {
      const { data } = await api(`/api/universities/${item.id}`)
      show({ ...emptyUni, ...data }, nextMode)
      setError('')
    } catch (err) {
      setError(err.message)
      show({ ...emptyUni, ...item }, nextMode)
    }
  }

  const save = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')
    try {
      const body = {
        name: form.name,
        country: form.country || null,
        city: form.city || null,
        websiteUrl: form.websiteUrl || null,
        contactName: form.contactName || null,
        contactEmail: form.contactEmail || null,
        partnershipStatus: form.partnershipStatus,
        programsCount: Number(form.programsCount) || 0,
        studentsPlaced: Number(form.studentsPlaced) || 0,
        notes: form.notes || null,
      }
      if (form.id) {
        await api(`/api/universities/${form.id}`, { method: 'PATCH', body })
      } else {
        await api('/api/universities', { method: 'POST', body })
      }
      setMessage('Saved.')
      close()
      load()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const remove = async (item) => {
    if (!confirmDelete(item.name)) return
    try {
      await api(`/api/universities/${item.id}`, { method: 'DELETE' })
      if (form?.id === item.id) close()
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#6b7c72] mb-1">Network</p>
          <h1 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            University partners
          </h1>
          <p className="text-sm text-[#6b7c72] mt-2">Website logos live under Website content → Partners. This list is the university network staff work from.</p>
        </div>
        {canEdit && (
          <button type="button" className="h-9 px-3 text-sm bg-[#1a5c2a] text-white rounded-lg" onClick={() => show({ ...emptyUni }, 'edit')}>
            Add university
          </button>
        )}
      </div>

      {error && <p className="text-red-700 text-sm">{error}</p>}
      {message && <p className="text-sm bg-[#e7f6ea] text-[#1a5c2a] px-4 py-3">{message}</p>}

      <div className="bg-white border border-[#dce6df] overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-wider text-[#6b7c72] border-b border-[#dce6df]">
            <tr>
              <th className="px-4 py-3 font-medium">University</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium"> </th>
            </tr>
          </thead>
          <tbody>
            {universities.map((item) => (
              <tr key={item.id} className="border-b border-[#edf2ef]">
                <td className="px-4 py-3 font-medium">{item.name}</td>
                <td className="px-4 py-3 text-[#6b7c72]">{[item.city, item.country].filter(Boolean).join(', ') || '—'}</td>
                <td className="px-4 py-3"><span className={`px-2 py-1 text-[11px] ${statusClass(item.partnershipStatus)}`}>{item.partnershipStatus}</span></td>
                <td className="px-4 py-3">
                  <span className="flex gap-2 text-xs justify-end">
                    <button type="button" onClick={() => open(item, 'view')}>View</button>
                    {canEdit && (
                      <>
                        <button type="button" onClick={() => open(item, 'edit')}>Edit</button>
                        <button type="button" className="text-[#9b2c2c]" onClick={() => remove(item)}>Delete</button>
                      </>
                    )}
                  </span>
                </td>
              </tr>
            ))}
            {!universities.length && (
              <tr><td colSpan={4} className="px-4 py-10 text-center text-[#6b7c72]">No universities yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        open={Boolean(form)}
        title={mode === 'view' ? 'View university' : form?.id ? 'Update university' : 'Create university'}
        dirty={dirty}
        size="lg"
        onClose={close}
      >
        {form ? (
          <form onSubmit={save} className="grid md:grid-cols-2 gap-3">
            <Field label="Name" value={form.name} onChange={(name) => setForm({ ...form, name })} disabled={disabled} required={mode !== 'view'} />
            <Field label="Country" value={form.country} onChange={(country) => setForm({ ...form, country })} disabled={disabled} />
            <Field label="City" value={form.city} onChange={(city) => setForm({ ...form, city })} disabled={disabled} />
            <Field label="Website" value={form.websiteUrl} onChange={(websiteUrl) => setForm({ ...form, websiteUrl })} disabled={disabled} />
            <Field label="Contact name" value={form.contactName} onChange={(contactName) => setForm({ ...form, contactName })} disabled={disabled} />
            <Field label="Contact email" value={form.contactEmail} onChange={(contactEmail) => setForm({ ...form, contactEmail })} disabled={disabled} />
            <label className="block text-sm">
              Status
              <select className="admin-field mt-1 w-full h-10 px-3 border border-[#dce6df] rounded-lg bg-white text-[#14241a] disabled:bg-[#f6f8f7] disabled:text-[#14241a] disabled:opacity-100" value={form.partnershipStatus} onChange={(event) => setForm({ ...form, partnershipStatus: event.target.value })} disabled={disabled}>
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
              </select>
            </label>
            <Field label="Programs" value={form.programsCount} onChange={(programsCount) => setForm({ ...form, programsCount })} disabled={disabled} />
            <Field label="Students placed" value={form.studentsPlaced} onChange={(studentsPlaced) => setForm({ ...form, studentsPlaced })} disabled={disabled} />
            <div className="md:col-span-2">
              <Field label="Notes" value={form.notes} onChange={(notes) => setForm({ ...form, notes })} disabled={disabled} multiline rows={5} />
            </div>
            <div className="md:col-span-2 flex flex-wrap justify-end gap-2 pt-2">
              <ModalCancel dirty={dirty} onClick={close} />
              {mode === 'view' && canEdit && (
                <button type="button" className="h-10 px-4 border border-[#dce6df] text-sm rounded-lg" onClick={() => { setMode('edit'); setBaseline(formSnapshot(form)) }}>
                  Edit this record
                </button>
              )}
              {canEdit && mode !== 'view' && <SaveButton saving={saving} label={form.id ? 'Update university' : 'Create university'} />}
            </div>
          </form>
        ) : null}
      </Modal>
    </div>
  )
}
