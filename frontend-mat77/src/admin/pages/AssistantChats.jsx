import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '@/admin/lib/api.js'
import { formatDateTime, statusClass } from '@/admin/lib/format.js'
import { useAuth } from '@/admin/context/Auth.jsx'
import Modal, { ModalCancel } from '@/admin/components/Modal.jsx'
import { Field, SaveButton } from '@/admin/components/Fields.jsx'

const filters = ['All chats', 'New', 'In review', 'Closed']

function speakerLabel(role) {
  if (role === 'visitor') return 'Visitor'
  if (role === 'matt') return 'Matt'
  if (role === 'staff') return 'Staff note'
  return role
}

export default function AssistantChats() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const canEdit = user?.role !== 'viewer'
  const [items, setItems] = useState([])
  const [meta, setMeta] = useState({})
  const [status, setStatus] = useState('All chats')
  const [q, setQ] = useState('')
  const [selected, setSelected] = useState(null)
  const [error, setError] = useState('')
  const [note, setNote] = useState('')
  const [staffNote, setStaffNote] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () => {
    const params = new URLSearchParams({ limit: '50' })
    if (q) params.set('q', q)
    if (status) params.set('status', status)
    api(`/api/assistant-chats?${params}`)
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
    openChat(id)
  }, [id])

  const openChat = async (chatId) => {
    try {
      const { data } = await api(`/api/assistant-chats/${chatId}`)
      setSelected(data)
      setNote(data.notes || '')
      setStaffNote('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  const closeChat = () => {
    setSelected(null)
    if (id) navigate('/matt-chats', { replace: true })
  }

  const saveUpdates = async (event) => {
    event.preventDefault()
    if (!selected) return
    setSaving(true)
    try {
      const { data } = await api(`/api/assistant-chats/${selected.id}`, {
        method: 'PATCH',
        body: { status: selected.statusKey, notes: note },
      })
      setSelected(data)
      load()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const addStaffNote = async (event) => {
    event.preventDefault()
    if (!selected || staffNote.trim().length < 2) return
    setSaving(true)
    try {
      const { data } = await api(`/api/assistant-chats/${selected.id}/notes`, {
        method: 'POST',
        body: { content: staffNote.trim() },
      })
      setSelected(data)
      setStaffNote('')
      load()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-[0.2em] uppercase text-[#6b7c72] mb-1">Website</p>
        <h1 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          Matt chats
        </h1>
        <p className="text-sm text-[#5b6b63] mt-2 max-w-2xl">
          Questions visitors ask Matt, and the replies they received. Open a chat to read the full thread, mark it, and add a staff note.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setStatus(item)}
            className={`h-9 px-3 text-sm border rounded-lg ${status === item ? 'bg-[#1a5c2a] text-white border-[#1a5c2a]' : 'bg-white border-[#dce6df]'}`}
          >
            {item}
            {item === 'All chats' && meta.total != null ? ` (${meta.total})` : ''}
          </button>
        ))}
      </div>

      <input
        value={q}
        onChange={(event) => setQ(event.target.value)}
        placeholder="Search questions and replies"
        className="w-full h-11 px-4 bg-white border border-[#dce6df] text-sm outline-none focus:border-[#2d7a3a] rounded-lg"
      />

      {error && <p className="text-red-700 text-sm">{error}</p>}

      <div className="bg-white border border-[#dce6df] overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-wider text-[#6b7c72] border-b border-[#dce6df]">
            <tr>
              <th className="px-4 py-3 font-medium">Latest question</th>
              <th className="px-4 py-3 font-medium">Page</th>
              <th className="px-4 py-3 font-medium">Messages</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Last activity</th>
              <th className="px-4 py-3 font-medium"> </th>
            </tr>
          </thead>
          <tbody>
            {items.map((chat) => (
              <tr key={chat.id} className={`border-b border-[#edf2ef] ${selected?.id === chat.id ? 'bg-[#f3f6f4]' : ''}`}>
                <td className="px-4 py-3 max-w-md">
                  <span className="block truncate">{chat.preview || 'Chat'}</span>
                </td>
                <td className="px-4 py-3 text-[#6b7c72]">{chat.pagePath || '—'}</td>
                <td className="px-4 py-3">{chat.messageCount}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 text-[11px] ${statusClass(chat.status)}`}>{chat.status}</span>
                </td>
                <td className="px-4 py-3 text-[#6b7c72]">{formatDateTime(chat.lastMessageAt)}</td>
                <td className="px-4 py-3">
                  <button type="button" className="text-xs text-[#1a5c2a]" onClick={() => openChat(chat.id)}>
                    View
                  </button>
                </td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[#6b7c72]">
                  No Matt chats yet. They appear here when a visitor uses Ask Matt on the website.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={Boolean(selected)} title="Matt conversation" size="md" onClose={closeChat}>
        {selected ? (
          <div className="space-y-4">
            <p className="text-sm text-[#6b7c72]">
              {selected.pagePath ? `Page: ${selected.pagePath}` : 'Website chat'} · {formatDateTime(selected.lastMessageAt)}
            </p>
            <div className="max-h-80 overflow-auto space-y-3 border border-[#edf2ef] bg-[#f8faf8] p-3 rounded-lg">
              {(selected.messages || []).map((item) => (
                <div key={item.id} className={`text-sm ${item.role === 'visitor' ? '' : item.role === 'staff' ? 'text-[#5b3d8f]' : 'text-[#1a5c2a]'}`}>
                  <p className="text-[11px] uppercase tracking-wider text-[#6b7c72] mb-1">{speakerLabel(item.role)}</p>
                  <p className="whitespace-pre-wrap leading-relaxed">{item.content}</p>
                </div>
              ))}
            </div>
            {canEdit ? (
              <>
                <form onSubmit={saveUpdates} className="space-y-3">
                  <label className="block text-sm">
                    Status
                    <select
                      className="admin-field mt-1 w-full h-10 px-3 border border-[#dce6df] rounded-lg"
                      value={selected.statusKey}
                      onChange={(event) => setSelected((current) => ({ ...current, statusKey: event.target.value }))}
                    >
                      <option value="new">New</option>
                      <option value="in_review">In review</option>
                      <option value="closed">Closed</option>
                    </select>
                  </label>
                  <Field label="Internal notes" value={note} onChange={setNote} multiline rows={3} />
                  <SaveButton saving={saving} label="Save updates" />
                </form>
                <form onSubmit={addStaffNote} className="space-y-3 pt-2 border-t border-[#edf2ef]">
                  <Field label="Add a staff note to this thread" value={staffNote} onChange={setStaffNote} multiline rows={3} />
                  <SaveButton saving={saving} label="Add note" />
                </form>
              </>
            ) : null}
            <div className="flex justify-end">
              <ModalCancel onClick={closeChat}>Close</ModalCancel>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}
