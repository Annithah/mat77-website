import { useEffect, useState } from 'react'
import { api } from '@/admin/lib/api.js'
import { formatDateTime, statusClass } from '@/admin/lib/format.js'
import { useAuth } from '@/admin/context/Auth.jsx'
import { Field, SaveButton } from '@/admin/components/Fields.jsx'
import Modal, { ModalCancel, formSnapshot } from '@/admin/components/Modal.jsx'

const empty = { email: '', fullName: '', role: 'editor', jobTitle: '', password: '' }

export default function Team() {
  const { user } = useAuth()
  const isAdmin = user?.role === 'administrator'
  const [members, setMembers] = useState([])
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [inviteNote, setInviteNote] = useState('')
  const [showInvite, setShowInvite] = useState(false)
  const [selected, setSelected] = useState(null)
  const [saving, setSaving] = useState(false)
  const inviteDirty = showInvite && formSnapshot(form) !== formSnapshot(empty)

  const load = () => {
    api('/api/users')
      .then(({ data }) => {
        setMembers(data || [])
        setError('')
      })
      .catch((err) => setError(err.message))
  }

  useEffect(() => {
    load()
  }, [])

  const closeInvite = () => {
    setShowInvite(false)
    setForm(empty)
  }

  const invite = async (event) => {
    event.preventDefault()
    setInviteNote('')
    setSaving(true)
    try {
      const body = { ...form }
      if (!body.password) delete body.password
      const { data } = await api('/api/users', { method: 'POST', body })
      if (data.temporaryPassword) {
        setInviteNote(`Temporary password for ${data.email}: ${data.temporaryPassword}`)
      } else {
        setInviteNote(`${data.fullName} was added.`)
      }
      closeInvite()
      load()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const updateStatus = async (id, status) => {
    try {
      await api(`/api/users/${id}`, { method: 'PATCH', body: { status } })
      if (selected?.id === id) setSelected((current) => ({ ...current, status }))
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#6b7c72] mb-1">Staff</p>
          <h1 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Team access
          </h1>
          <p className="text-sm text-[#6b7c72] mt-2">There is no public register. New staff are invited here.</p>
        </div>
        {isAdmin && (
          <button type="button" className="h-10 px-4 bg-[#1a5c2a] text-white text-sm rounded-lg" onClick={() => setShowInvite(true)}>
            Invite member
          </button>
        )}
      </div>

      {error && <p className="text-red-700 text-sm">{error}</p>}
      {inviteNote && <p className="text-sm bg-[#e7f6ea] text-[#1a5c2a] px-4 py-3">{inviteNote}</p>}

      <div className="bg-white border border-[#dce6df] overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-wider text-[#6b7c72] border-b border-[#dce6df]">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Last login</th>
              <th className="px-4 py-3 font-medium"> </th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-b border-[#edf2ef]">
                <td className="px-4 py-3">
                  <p className="font-medium">{member.fullName}</p>
                  <p className="text-xs text-[#6b7c72]">{member.email}</p>
                </td>
                <td className="px-4 py-3 capitalize">{member.role}</td>
                <td className="px-4 py-3"><span className={`px-2 py-1 text-[11px] ${statusClass(member.status)}`}>{member.status}</span></td>
                <td className="px-4 py-3 text-[#6b7c72]">{formatDateTime(member.lastLoginAt)}</td>
                <td className="px-4 py-3">
                  <span className="flex gap-2 text-xs justify-end">
                    <button type="button" onClick={() => setSelected(member)}>View</button>
                    {isAdmin && member.id !== user.id && member.status === 'active' && (
                      <button type="button" className="text-[#9b2c2c]" onClick={() => updateStatus(member.id, 'suspended')}>
                        Suspend
                      </button>
                    )}
                    {isAdmin && member.id !== user.id && member.status !== 'active' && (
                      <button type="button" className="text-[#1a5c2a]" onClick={() => updateStatus(member.id, 'active')}>
                        Activate
                      </button>
                    )}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={Boolean(selected)} title="Team member" size="sm" onClose={() => setSelected(null)}>
        {selected ? (
          <div className="space-y-3 text-sm">
            <p><span className="text-[#6b7c72]">Name:</span> {selected.fullName}</p>
            <p><span className="text-[#6b7c72]">Email:</span> {selected.email}</p>
            <p><span className="text-[#6b7c72]">Role:</span> <span className="capitalize">{selected.role}</span></p>
            <p><span className="text-[#6b7c72]">Job title:</span> {selected.jobTitle || '—'}</p>
            <p><span className="text-[#6b7c72]">Status:</span> {selected.status}</p>
            <p><span className="text-[#6b7c72]">Last login:</span> {formatDateTime(selected.lastLoginAt)}</p>
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <ModalCancel onClick={() => setSelected(null)}>Close</ModalCancel>
              {isAdmin && selected.id !== user.id && selected.status === 'active' && (
                <button type="button" className="h-10 px-4 text-sm rounded-lg border border-[#dce6df] text-[#9b2c2c]" onClick={() => updateStatus(selected.id, 'suspended')}>
                  Suspend
                </button>
              )}
              {isAdmin && selected.id !== user.id && selected.status !== 'active' && (
                <button type="button" className="h-10 px-4 text-sm rounded-lg bg-[#1a5c2a] text-white" onClick={() => updateStatus(selected.id, 'active')}>
                  Activate
                </button>
              )}
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal open={showInvite} title="Invite team member" dirty={inviteDirty} size="md" onClose={closeInvite}>
        <form onSubmit={invite} className="space-y-3">
          <Field label="Email" type="email" required value={form.email} onChange={(email) => setForm({ ...form, email })} />
          <Field label="Full name" required value={form.fullName} onChange={(fullName) => setForm({ ...form, fullName })} />
          <Field label="Job title" value={form.jobTitle} onChange={(jobTitle) => setForm({ ...form, jobTitle })} />
          <label className="block text-sm">
            Role
            <select className="mt-1 w-full h-10 px-3 border border-[#dce6df] rounded-lg" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="administrator">Administrator</option>
              <option value="editor">Editor</option>
              <option value="viewer">Viewer</option>
            </select>
          </label>
          <label className="block text-sm">
            Password (optional)
            <input
              type="password"
              className="mt-1 w-full h-10 px-3 border border-[#dce6df] rounded-lg"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Leave blank to auto-generate"
            />
          </label>
          <div className="flex flex-wrap justify-end gap-2 pt-2">
            <ModalCancel dirty={inviteDirty} onClick={closeInvite} />
            <SaveButton saving={saving} label="Invite team member" />
          </div>
        </form>
      </Modal>
    </div>
  )
}
