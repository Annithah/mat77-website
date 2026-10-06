import MediaField from '@/admin/components/MediaField.jsx'
import { iconNames, serviceIconNames, ServiceIcon } from '@/lib/icons.jsx'

export function confirmDelete(label) {
  return window.confirm(`Delete “${label}”? This cannot be undone.`)
}

const fieldControl =
  'admin-field mt-1 w-full px-3 border border-[#dce6df] rounded-lg bg-white text-[#14241a] placeholder:text-[#6b7c72] disabled:bg-[#f6f8f7] disabled:text-[#14241a] disabled:opacity-100'

export function Field({ label, value, onChange, multiline, disabled, rows = 4, help, required, type = 'text' }) {
  return (
    <label className="block text-sm text-[#14241a]">
      {label}
      {help ? <span className="block text-xs text-[#6b7c72] font-normal mt-0.5">{help}</span> : null}
      {multiline ? (
        <textarea
          rows={rows}
          required={required}
          className={`${fieldControl} py-2`}
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
        />
      ) : (
        <input
          type={type}
          required={required}
          className={`${fieldControl} h-10`}
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
        />
      )}
    </label>
  )
}

export function IconField({ value, onChange, disabled, names = serviceIconNames, label = 'Icon' }) {
  return (
    <label className="block text-sm text-[#14241a]">
      {label}
      <span className="mt-1 flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center border border-[#dce6df] rounded-lg bg-[#f6f8f7] text-[#1a5c2a] shrink-0">
          <ServiceIcon name={value} size={18} />
        </span>
        <select
          className={`${fieldControl} !mt-0 flex-1 h-10`}
          value={value || names[0] || ''}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
        >
          {names.map((name) => (
            <option key={name} value={name}>
              {name.replace(/-/g, ' ')}
            </option>
          ))}
        </select>
      </span>
    </label>
  )
}

export function SaveButton({ saving, label = 'Save' }) {
  return (
    <button type="submit" disabled={saving} className="h-10 px-4 bg-[#1a5c2a] text-white text-sm rounded-lg disabled:opacity-60">
      {saving ? 'Saving…' : label}
    </button>
  )
}

export function PageFields({ page, setPages, canEdit }) {
  if (!page) return <p className="text-sm text-[#6b7c72]">This section is missing from the database.</p>
  const update = (patch) => setPages((current) => current.map((item) => (item.slug === page.slug ? { ...item, ...patch } : item)))
  return (
    <div className="grid gap-3">
      <Field label="Section label" value={page.title} onChange={(title) => update({ title })} disabled={!canEdit} />
      <Field label="Eyebrow" value={page.eyebrow} onChange={(eyebrow) => update({ eyebrow })} disabled={!canEdit} />
      <Field label="Headline" value={page.headline} onChange={(headline) => update({ headline })} disabled={!canEdit} />
      <Field label="Body (use a blank line between paragraphs)" value={page.body} onChange={(body) => update({ body })} disabled={!canEdit} multiline rows={12} />
    </div>
  )
}

export function StructuredPageFields({ form, setForm, disabled, showCard }) {
  const set = (key) => (value) => setForm((current) => ({ ...current, [key]: value }))
  return (
    <div className="grid gap-3">
      {showCard ? (
        <Field
          label="Listing card"
          help="Two or three short sentences. This is what visitors see on the wing listing."
          value={form.card}
          onChange={set('card')}
          disabled={disabled}
          multiline
          rows={3}
        />
      ) : null}
      <Field label="Introduction" help="Opening paragraphs of the full page. Blank line between paragraphs." value={form.intro} onChange={set('intro')} disabled={disabled} multiline rows={6} />
      <Field label="The work in detail" help="The long explanation. Blank line between paragraphs." value={form.essay} onChange={set('essay')} disabled={disabled} multiline rows={12} />
      <Field label="In plain terms" value={form.plain} onChange={set('plain')} disabled={disabled} multiline rows={5} />
      <Field label="What this looks like" help="One example per line." value={form.looksLike} onChange={set('looksLike')} disabled={disabled} multiline rows={6} />
      <Field label="What we actually do" help="One piece of work per line." value={form.practice} onChange={set('practice')} disabled={disabled} multiline rows={8} />
      <Field label="Who it is for" value={form.who} onChange={set('who')} disabled={disabled} multiline rows={4} />
      <Field label="How the work runs" help="One step per line." value={form.process} onChange={set('process')} disabled={disabled} multiline rows={8} />
      <Field label="What you should have ready" help="One item per line." value={form.ready} onChange={set('ready')} disabled={disabled} multiline rows={6} />
      <Field label="Time, cost and how we start" help="Blank line between paragraphs." value={form.timing} onChange={set('timing')} disabled={disabled} multiline rows={5} />
      <Field label="What you leave with" value={form.leave} onChange={set('leave')} disabled={disabled} multiline rows={4} />
      <Field label="What we will not do" value={form.notDo} onChange={set('notDo')} disabled={disabled} multiline rows={4} />
      <Field label="When to open another page" value={form.nextPage} onChange={set('nextPage')} disabled={disabled} multiline rows={3} />
      <Field
        label="Questions we hear"
        help="Write each pair as Q: … then A: … with a blank line between questions."
        value={form.faqs}
        onChange={set('faqs')}
        disabled={disabled}
        multiline
        rows={10}
      />
    </div>
  )
}

export function VisibilityField({ item, onChange, disabled, label = 'Visible on the website' }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={item.isActive !== false} onChange={(event) => onChange(event.target.checked)} disabled={disabled} />
      {label}
    </label>
  )
}

export { MediaField, iconNames, serviceIconNames }
