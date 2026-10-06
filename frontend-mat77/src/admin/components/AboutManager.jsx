import { useEffect, useState } from 'react'
import BlockList from '@/admin/components/BlockList.jsx'
import PageRecord from '@/admin/components/PageRecord.jsx'
import { confirmDelete, Field, IconField, MediaField, SaveButton } from '@/admin/components/Fields.jsx'
import Modal, { ModalCancel, formSnapshot } from '@/admin/components/Modal.jsx'
import { ServiceIcon, statIconName } from '@/lib/icons.jsx'
import { aboutCopy } from '@/lib/pageCopy.js'
import { aboutDeep } from '@/lib/deepCopy.js'
import { parseJsonSetting, pickList } from '@/lib/pageBlocks.js'

function extrasFromSettings(settings) {
  const parsed = parseJsonSetting(settings.about_extra, {})
  return {
    model: pickList(parsed.model, aboutDeep.model),
    principles: pickList(parsed.principles, aboutCopy.principles),
    expect: pickList(parsed.expect, aboutDeep.expect),
    faqs: pickList(parsed.faqs, aboutDeep.faqs),
  }
}

export default function AboutManager({
  setPages,
  settings,
  setSettings,
  stats,
  canEdit,
  saving,
  editing,
  setEditing,
  onSavePage,
  onSaveSettings,
  onGetStat,
  onSaveStat,
  onDeleteStat,
}) {
  const [extras, setExtras] = useState(() => extrasFromSettings(settings))
  const [mode, setMode] = useState('edit')
  const [baseline, setBaseline] = useState('')
  const disabled = !canEdit || mode === 'view'
  const dirty = Boolean(editing) && mode !== 'view' && formSnapshot(editing) !== baseline
  const set = (key, value) => setSettings((current) => ({ ...current, [key]: value }))

  useEffect(() => {
    setExtras(extrasFromSettings(settings))
  }, [settings.about_extra])

  const open = async (item, nextMode) => {
    let record = item
    if (onGetStat && item.id) {
      try {
        const { data } = await onGetStat(item.id)
        record = data
      } catch {
        record = item
      }
    }
    setEditing({ ...record, emoji: statIconName(record) })
    setMode(nextMode)
    setBaseline(formSnapshot({ ...record, emoji: statIconName(record) }))
  }

  const writeExtras = (next) => {
    setExtras(next)
    return onSaveSettings({
      about_mission: settings.about_mission || '',
      about_highlights: settings.about_highlights || '',
      about_image: settings.about_image || '',
      about_video: settings.about_video || '',
      about_extra: JSON.stringify(next),
    })
  }

  const saveExtras = () => writeExtras(extras)

  return (
    <div className="space-y-4">
      <PageRecord
        slug="about"
        setPages={setPages}
        canEdit={canEdit}
        saving={saving}
        publicPath="/about"
        description="This is the public About page. Open it, change the copy, and the website uses this record. The first paragraph is the hero. The rest is the group story."
        onSave={(page) => onSavePage(page)}
      />

      <form
        onSubmit={(event) => {
          event.preventDefault()
          saveExtras()
        }}
        className="bg-white border border-[#dce6df] p-5 space-y-4"
      >
        <h2 className="font-semibold">Mission, highlights and media</h2>
        <Field label="Mission" value={settings.about_mission} onChange={(value) => set('about_mission', value)} disabled={!canEdit} multiline rows={4} />
        <Field
          label="Highlights (one per line)"
          value={(settings.about_highlights || '').split('|').join('\n')}
          onChange={(value) => set('about_highlights', value.split('\n').map((line) => line.trim()).filter(Boolean).join('|'))}
          disabled={!canEdit}
          multiline
        />
        <MediaField label="About image" value={settings.about_image} accept="image/*" onChange={(value) => set('about_image', value)} disabled={!canEdit} />
        <MediaField label="About video (optional)" value={settings.about_video} accept="video/mp4,video/webm" onChange={(value) => set('about_video', value)} disabled={!canEdit} />
        {canEdit && <SaveButton saving={saving} label="Save mission and media" />}
      </form>

      <div className="bg-white border border-[#dce6df] p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-semibold">Stats</h2>
            <p className="text-xs text-[#6b7c72] mt-1">These numbers appear at the top of the About page.</p>
          </div>
          {canEdit && (
            <button type="button" className="h-9 px-3 text-sm bg-[#1a5c2a] text-white rounded-lg" onClick={() => { const blank = { label: '', value: '', emoji: 'briefcase', sortOrder: stats.length + 1 }; setMode('edit'); setEditing(blank); setBaseline(formSnapshot(blank)) }}>
              Add stat
            </button>
          )}
        </div>
        {stats.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-3 py-2 border-b border-[#edf2ef]">
            <span className="flex items-center gap-2 min-w-0">
              <span className="inline-flex h-8 w-8 items-center justify-center border border-[#dce6df] rounded-lg text-[#1a5c2a] shrink-0">
                <ServiceIcon name={statIconName(item)} size={16} />
              </span>
              <span className="truncate">{item.value} {item.label}</span>
            </span>
            <span className="flex gap-2 text-xs">
              <button type="button" onClick={() => open(item, 'view')}>View</button>
              {canEdit && (
                <>
                  <button type="button" onClick={() => open(item, 'edit')}>Edit</button>
                  <button type="button" className="text-[#9b2c2c]" onClick={() => confirmDelete(`${item.value} ${item.label}`) && onDeleteStat(item.id)}>Delete</button>
                </>
              )}
            </span>
          </div>
        ))}
        <Modal
          open={Boolean(editing)}
          title={mode === 'view' ? 'View stat' : editing?.id ? 'Update stat' : 'Create stat'}
          dirty={dirty}
          size="sm"
          onClose={() => setEditing(null)}
        >
          {editing ? (
            <form className="space-y-3" onSubmit={(event) => { event.preventDefault(); if (mode !== 'view') onSaveStat(editing) }}>
              <Field label="Label" value={editing.label} onChange={(label) => setEditing({ ...editing, label })} disabled={disabled} />
              <Field label="Value" value={editing.value} onChange={(value) => setEditing({ ...editing, value })} disabled={disabled} />
              <IconField label="Icon" value={statIconName(editing)} onChange={(emoji) => setEditing({ ...editing, emoji })} disabled={disabled} />
              <Field label="Order" value={editing.sortOrder} onChange={(sortOrder) => setEditing({ ...editing, sortOrder: Number(sortOrder) || 0 })} disabled={disabled} />
              <div className="flex flex-wrap justify-end gap-2 pt-2">
                <ModalCancel dirty={dirty} onClick={() => setEditing(null)} />
                {mode === 'view' && canEdit && (
                  <button type="button" className="h-10 px-4 border border-[#dce6df] text-sm rounded-lg" onClick={() => { setMode('edit'); setBaseline(formSnapshot(editing)) }}>Edit this record</button>
                )}
                {canEdit && mode !== 'view' && <SaveButton saving={saving} />}
              </div>
            </form>
          ) : null}
        </Modal>
      </div>

      <BlockList title="How the group runs" help="Three cards on the About page." items={extras.model} onChange={(model) => writeExtras({ ...extras, model })} canEdit={canEdit} />
      <BlockList title="How we work" help="Four principles." items={extras.principles} onChange={(principles) => writeExtras({ ...extras, principles })} canEdit={canEdit} />
      <BlockList title="What to expect" items={extras.expect} onChange={(expect) => writeExtras({ ...extras, expect })} canEdit={canEdit} />
      <BlockList title="Questions we hear" kind="faqs" items={extras.faqs} onChange={(faqs) => writeExtras({ ...extras, faqs })} canEdit={canEdit} />

      {canEdit && (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            saveExtras()
          }}
        >
          <SaveButton saving={saving} label="Save About sections" />
        </form>
      )}
    </div>
  )
}
