import { useEffect, useMemo, useState } from 'react'
import { api } from '@/admin/lib/api.js'
import { useAuth } from '@/admin/context/Auth.jsx'
import MediaField from '@/admin/components/MediaField.jsx'
import AboutManager from '@/admin/components/AboutManager.jsx'
import GatewayManager from '@/admin/components/GatewayManager.jsx'
import ServiceManager from '@/admin/components/ServiceManager.jsx'
import ServicesHubManager from '@/admin/components/ServicesHubManager.jsx'
import { confirmDelete, Field, PageFields, SaveButton } from '@/admin/components/Fields.jsx'
import Modal, { ModalCancel, formSnapshot } from '@/admin/components/Modal.jsx'

const tabs = ['Home', 'Welcome slides', 'About', 'Services', 'North South', 'South North', 'Partners', 'Contact']

export default function Content() {
  const { user } = useAuth()
  const canEdit = user?.role !== 'viewer'
  const [tab, setTab] = useState('Home')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [pages, setPages] = useState([])
  const [settings, setSettings] = useState({})
  const [services, setServices] = useState([])
  const [gateway, setGateway] = useState({ support: [], process: [], why: [] })
  const [partners, setPartners] = useState([])
  const [offices, setOffices] = useState([])
  const [stats, setStats] = useState([])
  const [slides, setSlides] = useState([])
  const [editing, setEditing] = useState(null)

  const bySlug = useMemo(() => Object.fromEntries(pages.map((page) => [page.slug, page])), [pages])

  const load = () => {
    Promise.all([
      api('/api/content/pages'),
      api('/api/content/settings'),
      api('/api/content/services'),
      api('/api/content/gateway'),
      api('/api/partners'),
      api('/api/content/offices'),
      api('/api/content/stats'),
      api('/api/content/slides').catch(() => ({ data: [] })),
    ])
      .then(([pageRes, settingRes, serviceRes, gatewayRes, partnerRes, officeRes, statRes, slideRes]) => {
        setPages(pageRes.data || [])
        setSettings(settingRes.data || {})
        setServices(serviceRes.data || [])
        setGateway(gatewayRes.data || { support: [], process: [], why: [] })
        setPartners(partnerRes.data || [])
        setOffices(officeRes.data || [])
        setStats(statRes.data || [])
        setSlides(slideRes.data || [])
        setError('')
      })
      .catch((err) => setError(err.message))
  }

  useEffect(() => {
    load()
  }, [])

  const run = async (fn) => {
    setSaving(true)
    setError('')
    setMessage('')
    try {
      await fn()
      setMessage('Saved. Refresh the public website to see the change.')
      setEditing(null)
      load()
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setSaving(false)
    }
  }

  const savePage = (slug, extra = {}) =>
    api(`/api/content/pages/${slug}`, { method: 'PATCH', body: { ...bySlug[slug], ...extra } })

  const saveSettings = (patch) => api('/api/content/settings', { method: 'PATCH', body: patch })

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-[0.2em] uppercase text-[#6b7c72] mb-1">Public site</p>
        <h1 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          Website content
        </h1>
        <p className="text-sm text-[#6b7c72] mt-2">Add, edit or remove the copy, lists, images and video on every public section. Welcome slides can use the prepared library or a file from this computer.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => { setTab(item); setEditing(null) }}
            className={`h-9 px-3 text-sm border ${tab === item ? 'bg-[#1a5c2a] text-white border-[#1a5c2a]' : 'bg-white border-[#dce6df]'}`}
          >
            {item}
          </button>
        ))}
      </div>

      {error && <p className="text-red-700 text-sm">{error}</p>}
      {message && <p className="text-sm bg-[#e7f6ea] text-[#1a5c2a] px-4 py-3">{message}</p>}

      {tab === 'Welcome slides' && (
        <ListSection
          title="Welcome slides"
          page={null}
          setPages={setPages}
          items={slides}
          canEdit={canEdit}
          saving={saving}
          editing={editing}
          setEditing={setEditing}
          onSavePage={() => Promise.resolve()}
          getItem={(id) => api(`/api/content/slides/${id}`)}
          onSaveItem={(item) => run(() => item.id
            ? api(`/api/content/slides/${item.id}`, { method: 'PATCH', body: item })
            : api('/api/content/slides', { method: 'POST', body: item }))}
          onDeleteItem={(id) => run(() => api(`/api/content/slides/${id}`, { method: 'DELETE' }))}
          blank={() => ({ title: 'Global|Solutions', subtitle: '', imageUrl: '', videoUrl: '', isActive: true, sortOrder: slides.length + 1 })}
          renderItem={(item) => item.title || item.subtitle || 'Untitled slide'}
          fields={slideFields}
        />
      )}

      {tab === 'Home' && (
        <HomeForm page={bySlug.home} settings={settings} setSettings={setSettings} setPages={setPages} canEdit={canEdit} saving={saving} onSave={() => run(async () => {
          await savePage('home', { headline: bySlug.home?.headline, eyebrow: settings.motto, body: settings.tagline })
          await saveSettings({
            motto: settings.motto,
            tagline: settings.tagline,
            company_name: settings.company_name,
            email: settings.email,
            logo_url: settings.logo_url || '',
            hero_image_1: settings.hero_image_1 || '',
            hero_image_2: settings.hero_image_2 || '',
            hero_video: settings.hero_video || '',
          })
        })} />
      )}

      {tab === 'About' && (
        <AboutManager
          setPages={setPages}
          settings={settings}
          setSettings={setSettings}
          stats={stats}
          canEdit={canEdit}
          saving={saving}
          editing={editing}
          setEditing={setEditing}
          onSavePage={(page) => run(() => savePage('about', page))}
          onSaveSettings={(patch) => run(() => saveSettings(patch))}
          onGetStat={(id) => api(`/api/content/stats/${id}`)}
          onSaveStat={(item) => run(() => item.id
            ? api(`/api/content/stats/${item.id}`, { method: 'PATCH', body: item })
            : api('/api/content/stats', { method: 'POST', body: item }))}
          onDeleteStat={(id) => run(() => api(`/api/content/stats/${id}`, { method: 'DELETE' }))}
        />
      )}

      {tab === 'Services' && (
        <ServicesHubManager
          setPages={setPages}
          settings={settings}
          services={services}
          gateway={gateway}
          canEdit={canEdit}
          saving={saving}
          onSavePage={(page) => run(() => savePage('services', page))}
          onSaveSettings={(patch) => run(() => saveSettings(patch))}
          onSaveService={(item) => run(() => item.id
            ? api(`/api/content/services/${item.id}`, { method: 'PATCH', body: item })
            : api('/api/content/services', { method: 'POST', body: item }))}
          onDeleteService={(id) => run(() => api(`/api/content/services/${id}`, { method: 'DELETE' }))}
          onSaveGateway={(item) => run(() => item.id
            ? api(`/api/content/gateway/${item.id}`, { method: 'PATCH', body: item })
            : api('/api/content/gateway', { method: 'POST', body: item }))}
          onDeleteGateway={(id) => run(() => api(`/api/content/gateway/${id}`, { method: 'DELETE' }))}
        />
      )}

      {tab === 'North South' && (
        <ServiceManager
          page={bySlug['north-south']}
          setPages={setPages}
          items={services}
          canEdit={canEdit}
          saving={saving}
          onSavePage={() => run(() => savePage('north-south'))}
          onSave={(item) => run(() => item.id
            ? api(`/api/content/services/${item.id}`, { method: 'PATCH', body: item })
            : api('/api/content/services', { method: 'POST', body: item }))}
          onDelete={(id) => run(() => api(`/api/content/services/${id}`, { method: 'DELETE' }))}
        />
      )}

      {tab === 'South North' && (
        <GatewayManager
          page={bySlug.gateway}
          gateway={gateway}
          setPages={setPages}
          canEdit={canEdit}
          saving={saving}
          onSavePage={() => run(() => savePage('gateway'))}
          onSave={(item) => run(() => item.id
            ? api(`/api/content/gateway/${item.id}`, { method: 'PATCH', body: item })
            : api('/api/content/gateway', { method: 'POST', body: item }))}
          onDelete={(id) => run(() => api(`/api/content/gateway/${id}`, { method: 'DELETE' }))}
        />
      )}

      {tab === 'Partners' && (
        <ListSection
          title="Partners"
          page={bySlug.partners}
          setPages={setPages}
          items={partners}
          canEdit={canEdit}
          saving={saving}
          editing={editing}
          setEditing={setEditing}
          onSavePage={() => run(() => savePage('partners'))}
          getItem={(id) => api(`/api/partners/${id}`)}
          onSaveItem={(item) => run(() => item.id
            ? api(`/api/partners/${item.id}`, { method: 'PATCH', body: item })
            : api('/api/partners', { method: 'POST', body: item }))}
          onDeleteItem={(id) => run(() => api(`/api/partners/${id}`, { method: 'DELETE' }))}
          blank={() => ({ name: '', websiteUrl: '', logoUrl: '', isActive: true })}
          renderItem={(item) => item.name}
          fields={partnerFields}
        />
      )}

      {tab === 'Contact' && (
        <ContactForm page={bySlug.contact} offices={offices} settings={settings} setPages={setPages} setSettings={setSettings} canEdit={canEdit} saving={saving} editing={editing} setEditing={setEditing} onSavePage={() => run(async () => {
          await savePage('contact')
          await saveSettings({ email: settings.email })
        })} onGetOffice={(id) => api(`/api/content/offices/${id}`)} onSaveOffice={(item) => run(() => item.id
          ? api(`/api/content/offices/${item.id}`, { method: 'PATCH', body: item })
          : api('/api/content/offices', { method: 'POST', body: item }))} onDeleteOffice={(id) => run(() => api(`/api/content/offices/${id}`, { method: 'DELETE' }))} />
      )}
    </div>
  )
}

function HomeForm({ page, settings, setSettings, setPages, canEdit, saving, onSave }) {
  const set = (key, value) => setSettings((current) => ({ ...current, [key]: value }))
  return (
    <form onSubmit={(event) => { event.preventDefault(); onSave() }} className="bg-white border border-[#dce6df] p-5 space-y-4">
      <PageFields page={page} setPages={setPages} canEdit={canEdit} />
      <Field label="Motto" value={settings.motto} onChange={(value) => set('motto', value)} disabled={!canEdit} />
      <Field label="Tagline" value={settings.tagline} onChange={(value) => set('tagline', value)} disabled={!canEdit} />
      <Field label="Company name" value={settings.company_name} onChange={(value) => set('company_name', value)} disabled={!canEdit} />
      <Field label="Public email" value={settings.email} onChange={(value) => set('email', value)} disabled={!canEdit} />
      <MediaField label="Logo" value={settings.logo_url} accept="image/*" onChange={(value) => set('logo_url', value)} disabled={!canEdit} />
      <MediaField label="Hero image 1" value={settings.hero_image_1} accept="image/*" onChange={(value) => set('hero_image_1', value)} disabled={!canEdit} />
      <MediaField label="Hero image 2" value={settings.hero_image_2} accept="image/*" onChange={(value) => set('hero_image_2', value)} disabled={!canEdit} />
      <MediaField label="Hero video (optional)" value={settings.hero_video} accept="video/mp4,video/webm" onChange={(value) => set('hero_video', value)} disabled={!canEdit} />
      {canEdit && <SaveButton saving={saving} />}
    </form>
  )
}

function ContactForm({ page, offices, settings, setPages, setSettings, canEdit, saving, editing, setEditing, onSavePage, onGetOffice, onSaveOffice, onDeleteOffice }) {
  const [mode, setMode] = useState('edit')
  const [baseline, setBaseline] = useState('')
  const disabled = !canEdit || mode === 'view'
  const dirty = Boolean(editing) && mode !== 'view' && formSnapshot(editing) !== baseline

  const open = async (item, nextMode) => {
    let record = item
    if (onGetOffice && item.id) {
      try {
        const { data } = await onGetOffice(item.id)
        record = data
      } catch {
        record = item
      }
    }
    setEditing(record)
    setMode(nextMode)
    setBaseline(formSnapshot(record))
  }

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <form onSubmit={(event) => { event.preventDefault(); onSavePage() }} className="bg-white border border-[#dce6df] p-5 space-y-4">
        <PageFields page={page} setPages={setPages} canEdit={canEdit} />
        <Field label="Public email" value={settings.email} onChange={(email) => setSettings((current) => ({ ...current, email }))} disabled={!canEdit} />
        {canEdit && <SaveButton saving={saving} />}
      </form>
      <div className="bg-white border border-[#dce6df] p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Offices</h2>
          {canEdit && (
            <button
              type="button"
              className="text-sm text-[#1a5c2a]"
              onClick={() => {
                const blank = { country: '', label: '', phone: '', email: settings.email || '', isLiaison: false }
                setMode('edit')
                setEditing(blank)
                setBaseline(formSnapshot(blank))
              }}
            >
              Add office
            </button>
          )}
        </div>
        {offices.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-3 py-2 border-b border-[#edf2ef]">
            <span>{item.label || item.country} · {item.phone}</span>
            <span className="flex gap-2 text-xs">
              <button type="button" onClick={() => open(item, 'view')}>View</button>
              {canEdit && (
                <>
                  <button type="button" onClick={() => open(item, 'edit')}>Edit</button>
                  <button type="button" className="text-[#9b2c2c]" onClick={() => confirmDelete(item.label || item.country) && onDeleteOffice(item.id)}>Delete</button>
                </>
              )}
            </span>
          </div>
        ))}
        <Modal
          open={Boolean(editing)}
          title={mode === 'view' ? 'View office' : editing?.id ? 'Update office' : 'Create office'}
          dirty={dirty}
          size="md"
          onClose={() => setEditing(null)}
        >
          {editing ? (
            <form className="space-y-3" onSubmit={(event) => { event.preventDefault(); if (mode !== 'view') onSaveOffice(editing) }}>
              <Field label="Country" value={editing.country} onChange={(country) => setEditing({ ...editing, country })} disabled={disabled} />
              <Field label="Label" value={editing.label} onChange={(label) => setEditing({ ...editing, label })} disabled={disabled} />
              <Field label="Phone" value={editing.phone} onChange={(phone) => setEditing({ ...editing, phone })} disabled={disabled} />
              <Field label="Email" value={editing.email} onChange={(email) => setEditing({ ...editing, email })} disabled={disabled} />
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
    </div>
  )
}

function ListSection({ title, page, setPages, items, canEdit, saving, editing, setEditing, onSavePage, onSaveItem, onDeleteItem, blank, renderItem, fields, getItem }) {
  const [mode, setMode] = useState('edit')
  const [baseline, setBaseline] = useState('')
  const disabled = !canEdit || mode === 'view'
  const dirty = Boolean(editing) && mode !== 'view' && formSnapshot(editing) !== baseline

  const open = async (item, nextMode) => {
    let record = item
    if (getItem && item.id) {
      try {
        const { data } = await getItem(item.id)
        record = data
      } catch {
        record = item
      }
    }
    setEditing(record)
    setMode(nextMode)
    setBaseline(formSnapshot(record))
  }

  return (
    <div className={`grid gap-4 ${page ? 'lg:grid-cols-2' : ''}`}>
      {page ? (
      <form onSubmit={(event) => { event.preventDefault(); onSavePage() }} className="bg-white border border-[#dce6df] p-5 space-y-4">
        <PageFields page={page} setPages={setPages} canEdit={canEdit} />
        {canEdit && <SaveButton saving={saving} />}
      </form>
      ) : null}
      <div className="bg-white border border-[#dce6df] p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">{title}</h2>
          {canEdit && (
            <button
              type="button"
              className="text-sm text-[#1a5c2a]"
              onClick={() => {
                const next = blank()
                setMode('edit')
                setEditing(next)
                setBaseline(formSnapshot(next))
              }}
            >
              Add
            </button>
          )}
        </div>
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-3 py-2 border-b border-[#edf2ef]">
            <span>{renderItem(item)}</span>
            <span className="flex gap-2 text-xs">
              <button type="button" onClick={() => open(item, 'view')}>View</button>
              {canEdit && (
                <>
                  <button type="button" onClick={() => open(item, 'edit')}>Edit</button>
                  <button type="button" className="text-[#9b2c2c]" onClick={() => confirmDelete(renderItem(item) || 'this record') && onDeleteItem(item.id)}>Delete</button>
                </>
              )}
            </span>
          </div>
        ))}
        <Modal
          open={Boolean(editing)}
          title={mode === 'view' ? `View ${title}` : editing?.id ? `Update ${title}` : `Create ${title}`}
          dirty={dirty}
          size="lg"
          onClose={() => setEditing(null)}
        >
          {editing ? (
            <form className="space-y-3" onSubmit={(event) => { event.preventDefault(); if (mode !== 'view') onSaveItem(editing) }}>
              {fields(editing, setEditing, disabled)}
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
    </div>
  )
}

function slideFields(item, setEditing, disabled) {
  return (
    <>
      <Field label="Headline (use | for a line break)" value={item.title} onChange={(title) => setEditing({ ...item, title })} disabled={disabled} />
      <Field label="Text on the slide" value={item.subtitle} onChange={(subtitle) => setEditing({ ...item, subtitle })} disabled={disabled} multiline />
      <MediaField label="Slide image" value={item.imageUrl} accept="image/*" onChange={(imageUrl) => setEditing({ ...item, imageUrl })} disabled={disabled} />
      <MediaField label="Slide video (optional, plays instead of the image)" value={item.videoUrl} accept="video/mp4,video/webm" onChange={(videoUrl) => setEditing({ ...item, videoUrl })} disabled={disabled} />
      <Field label="Order" value={item.sortOrder} onChange={(sortOrder) => setEditing({ ...item, sortOrder: Number(sortOrder) || 0 })} disabled={disabled} />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={item.isActive !== false} onChange={(event) => setEditing({ ...item, isActive: event.target.checked })} disabled={disabled} />
        Visible on the welcome page
      </label>
    </>
  )
}

function partnerFields(item, setEditing, disabled) {
  return (
    <>
      <Field label="Name" value={item.name} onChange={(name) => setEditing({ ...item, name })} disabled={disabled} />
      <Field label="Website" value={item.websiteUrl} onChange={(websiteUrl) => setEditing({ ...item, websiteUrl })} disabled={disabled} />
      <MediaField label="Logo" value={item.logoUrl} accept="image/*" onChange={(logoUrl) => setEditing({ ...item, logoUrl })} disabled={disabled} />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={item.isActive !== false} onChange={(event) => setEditing({ ...item, isActive: event.target.checked })} disabled={disabled} />
        Visible on the website
      </label>
    </>
  )
}

