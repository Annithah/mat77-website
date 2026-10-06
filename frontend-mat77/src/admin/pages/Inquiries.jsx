import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { api } from '@/admin/lib/api.js'
import { avatarTones, formatDateTime, statusClass } from '@/admin/lib/format.js'
import { useAuth } from '@/admin/context/Auth.jsx'
import ReportDownload from '@/admin/components/ReportDownload.jsx'
import Modal, { ModalCancel, formSnapshot } from '@/admin/components/Modal.jsx'
import { Field, SaveButton } from '@/admin/components/Fields.jsx'

const filters = ['All inquiries', 'New', 'In review', 'Qualified', 'Closed']
const emptyForm = { name: '', email: '', organisation: '', interest: '', message: '' }

export default function Inquiries() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const canEdit = user?.role !== 'viewer'
  const [items, setItems] = useState([])
  const [meta, setMeta] = useState({})
  const [status, setStatus] = useState('All inquiries')
  const [q, setQ] = useState('')
  const [selected, setSelected] = useState(null)
  const [error, setError] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const addDirty = showAdd && formSnapshot(form) !== formSnapshot(emptyForm)

  const load = () => {
    const params = new URLSearchParams({ limit: '50' })
    if (q) params.set('q', q)
    if (status) params.set('status', status)
    api(`/api/inquiries?${params}`)
      .then(({ data, meta: nextMeta }) => {
        setItems(data || [])
        setMeta(nextMeta || {})
        setError('')
      })
      .catch((err) => setError(err.message))
  }

  useEffect(() => {
    const timer = setTimeout(load, q ? 250 : 0)
    return () => clearTimeout(timer)
  }, [q, status])

  useEffect(() => {
    if (!id) return
    openInquiry(id)
  }, [id])

  const openInquiry = async (inquiryId) => {
    try {
      const { data } = await api(`/api/inquiries/${inquiryId}`)
      setShowAdd(false)
      setSelected(data)
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  const closeInquiry = () => {
    setSelected(null)
    if (id) navigate('/inquiries', { replace: true })
  }

  const closeAdd = () => {
    setShowAdd(false)
    setForm(emptyForm)
  }

  const updateStatus = async (nextStatus) => {
    if (!selected) return
    try {
      const { data } = await api(`/api/inquiries/${selected.id}/status`, {
        method: 'PATCH',
        body: { status: nextStatus },
      })
      setSelected((current) => ({ ...current, ...data }))
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  const addInquiry = async (event) => {
    event.preventDefault()
    setSaving(true)
    try {
      const { data } = await api('/api/inquiries', { method: 'POST', body: form })
      closeAdd()
      load()
      openInquiry(data.id)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#6b7c72] mb-1">Leads</p>
          <h1 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Student inquiries
          </h1>
        </div>
        {canEdit && (
          <button type="button" onClick={() => { setSelected(null); setShowAdd(true) }} className="h-10 px-4 bg-[#1a5c2a] text-white text-sm rounded-lg flex items-center gap-2">
            <Plus size={15} /> Add inquiry
          </button>
        )}
      </div>

      <ReportDownload defaultKind="inquiries" defaultRange="30" />

      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setStatus(item)}
            className={`h-9 px-3 text-sm border rounded-lg ${status === item ? 'bg-[#1a5c2a] text-white border-[#1a5c2a]' : 'bg-white border-[#dce6df]'}`}
          >
            {item}
            {item === 'All inquiries' && meta.total != null ? ` (${meta.total})` : ''}
          </button>
        ))}
      </div>

      <input
        value={q}
        onChange={(event) => setQ(event.target.value)}
        placeholder="Search by name, organisation or interest"
        className="w-full h-11 px-4 bg-white border border-[#dce6df] text-sm outline-none focus:border-[#2d7a3a] rounded-lg"
      />

      {error && <p className="text-red-700 text-sm">{error}</p>}

      <div className="bg-white border border-[#dce6df] overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-wider text-[#6b7c72] border-b border-[#dce6df]">
            <tr>
              <th className="px-4 py-3 font-medium">Student</th>
              <th className="px-4 py-3 font-medium">Organisation</th>
              <th className="px-4 py-3 font-medium">Interest</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Received</th>
              <th className="px-4 py-3 font-medium"> </th>
            </tr>
          </thead>
          <tbody>
            {items.map((inquiry) => (
              <tr
                key={inquiry.id}
                className={`border-b border-[#edf2ef] ${selected?.id === inquiry.id ? 'bg-[#f3f6f4]' : ''}`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className={`h-8 w-8 flex items-center justify-center text-[11px] font-semibold ${avatarTones[inquiry.tone] || avatarTones.sage}`}>
                      {inquiry.initials}
                    </span>
                    <span>
                      <span className="block font-medium">{inquiry.name}</span>
                      <span className="block text-xs text-[#6b7c72]">{inquiry.email}</span>
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">{inquiry.organisation || '—'}</td>
                <td className="px-4 py-3">{inquiry.interest}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 text-[11px] ${statusClass(inquiry.status)}`}>{inquiry.status}</span>
                </td>
                <td className="px-4 py-3 text-[#6b7c72]">{formatDateTime(inquiry.received || inquiry.createdAt)}</td>
                <td className="px-4 py-3">
                  <button type="button" className="text-xs text-[#1a5c2a]" onClick={() => openInquiry(inquiry.id)}>
                    View
                  </button>
                </td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[#6b7c72]">
                  No inquiries match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        open={Boolean(selected)}
        title="Inquiry details"
        size="md"
        onClose={closeInquiry}
      >
        {selected ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className={`h-12 w-12 flex items-center justify-center ${avatarTones[selected.tone] || avatarTones.sage}`}>
                {selected.initials}
              </span>
              <div>
                <p className="text-lg font-semibold">{selected.name}</p>
                <p className="text-sm text-[#6b7c72]">{selected.email || 'No email'}</p>
              </div>
            </div>
            <p><span className="text-[#6b7c72]">Organisation:</span> {selected.organisation || '—'}</p>
            <p><span className="text-[#6b7c72]">Interest:</span> {selected.interest}</p>
            <p><span className="text-[#6b7c72]">Source:</span> {selected.source}</p>
            <p><span className="text-[#6b7c72]">Received:</span> {formatDateTime(selected.received)}</p>
            {selected.message && (
              <div>
                <p className="text-[#6b7c72] mb-1">Message</p>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{selected.message}</p>
              </div>
            )}
            {canEdit && (
              <label className="block">
                <span className="text-[#6b7c72] text-sm">Status</span>
                <select
                  className="mt-1 w-full h-10 border border-[#dce6df] px-3 rounded-lg"
                  value={selected.statusKey}
                  onChange={(event) => updateStatus(event.target.value)}
                >
                  <option value="new">New</option>
                  <option value="in_review">In review</option>
                  <option value="qualified">Qualified</option>
                  <option value="closed">Closed</option>
                </select>
              </label>
            )}
            <div>
              <p className="text-[#6b7c72] text-sm mb-2">Activity</p>
              <div className="space-y-2">
                {(selected.activities || []).map((activity) => (
                  <p key={activity.id} className="text-xs text-[#5b6b63]">
                    {activity.detail} · {formatDateTime(activity.createdAt)}
                  </p>
                ))}
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <ModalCancel onClick={closeInquiry}>Close</ModalCancel>
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={showAdd}
        title="Add inquiry"
        dirty={addDirty}
        size="md"
        onClose={closeAdd}
      >
        <form onSubmit={addInquiry} className="space-y-4">
          <Field label="Name" required value={form.name} onChange={(name) => setForm((current) => ({ ...current, name }))} />
          <Field label="Email" type="email" value={form.email} onChange={(email) => setForm((current) => ({ ...current, email }))} />
          <Field label="Organisation" value={form.organisation} onChange={(organisation) => setForm((current) => ({ ...current, organisation }))} />
          <Field label="Interest" required value={form.interest} onChange={(interest) => setForm((current) => ({ ...current, interest }))} />
          <Field label="Message" value={form.message} onChange={(message) => setForm((current) => ({ ...current, message }))} multiline rows={4} />
          <div className="flex flex-wrap justify-end gap-2 pt-2">
            <ModalCancel dirty={addDirty} onClick={closeAdd} />
            <SaveButton saving={saving} label="Save inquiry" />
          </div>
        </form>
      </Modal>
    </div>
  )
}
