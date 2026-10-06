import { useEffect, useState } from 'react'
import BlockList from '@/admin/components/BlockList.jsx'
import GatewayManager from '@/admin/components/GatewayManager.jsx'
import PageRecord from '@/admin/components/PageRecord.jsx'
import { Field, SaveButton } from '@/admin/components/Fields.jsx'
import ServiceManager from '@/admin/components/ServiceManager.jsx'
import { servicesDeep } from '@/lib/deepCopy.js'
import { parseJsonSetting, pickList } from '@/lib/pageBlocks.js'

function extrasFromSettings(settings) {
  const parsed = parseJsonSetting(settings.services_extra, {})
  return {
    whyCome: pickList(parsed.whyCome, servicesDeep.whyCome),
    conversation: {
      kicker: parsed.conversation?.kicker || servicesDeep.conversation.kicker,
      title: parsed.conversation?.title || servicesDeep.conversation.title,
      body: pickList(parsed.conversation?.body, servicesDeep.conversation.body),
    },
    engagement: pickList(parsed.engagement, servicesDeep.engagement),
    who: pickList(parsed.who, servicesDeep.who),
    needFromYou: pickList(parsed.needFromYou, servicesDeep.needFromYou),
    notFor: pickList(parsed.notFor, servicesDeep.notFor),
    firstMeeting: pickList(parsed.firstMeeting, servicesDeep.firstMeeting),
    outcomes: pickList(parsed.outcomes, servicesDeep.outcomes),
    faqs: pickList(parsed.faqs, servicesDeep.faqs),
    northStory: pickList(parsed.northStory, servicesDeep.northStory),
    southStory: pickList(parsed.southStory, servicesDeep.southStory),
    platform: pickList(parsed.platform, servicesDeep.platform),
  }
}

export default function ServicesHubManager({
  setPages,
  settings,
  services,
  gateway,
  canEdit,
  saving,
  onSavePage,
  onSaveSettings,
  onSaveService,
  onDeleteService,
  onSaveGateway,
  onDeleteGateway,
}) {
  const [extras, setExtras] = useState(() => extrasFromSettings(settings))

  useEffect(() => {
    setExtras(extrasFromSettings(settings))
  }, [settings.services_extra])

  const writeExtras = (next) => {
    setExtras(next)
    return onSaveSettings({ services_extra: JSON.stringify(next) })
  }

  const setConversation = (patch) => setExtras((current) => ({ ...current, conversation: { ...current.conversation, ...patch } }))

  const saveExtras = () => writeExtras(extras)

  return (
    <div className="space-y-4">
      <PageRecord
        slug="services"
        setPages={setPages}
        canEdit={canEdit}
        saving={saving}
        publicPath="/services"
        description="This is the Services landing page. The first paragraph is the hero. The rest introduces the two wings. Each service below has its own public page."
        onSave={(page) => onSavePage(page)}
      />

      <form
        onSubmit={(event) => {
          event.preventDefault()
          saveExtras()
        }}
        className="bg-white border border-[#dce6df] p-5 space-y-4"
      >
        <h2 className="font-semibold">How the work starts</h2>
        <Field label="Kicker" value={extras.conversation.kicker} onChange={(kicker) => setConversation({ kicker })} disabled={!canEdit} />
        <Field label="Title" value={extras.conversation.title} onChange={(title) => setConversation({ title })} disabled={!canEdit} />
        <Field
          label="Body (blank line between paragraphs)"
          value={(extras.conversation.body || []).join('\n\n')}
          onChange={(body) => setConversation({ body: body.split(/\n{2,}/).map((line) => line.trim()).filter(Boolean) })}
          disabled={!canEdit}
          multiline
          rows={6}
        />
        {canEdit && <SaveButton saving={saving} label="Save this section" />}
      </form>

      <BlockList title="Why people write" items={extras.whyCome} onChange={(whyCome) => writeExtras({ ...extras, whyCome })} canEdit={canEdit} />
      <BlockList title="Wing cards" kind="points" items={extras.platform} onChange={(platform) => writeExtras({ ...extras, platform })} canEdit={canEdit} />
      <BlockList title="North South story" kind="lines" items={extras.northStory} onChange={(northStory) => writeExtras({ ...extras, northStory })} canEdit={canEdit} />
      <BlockList title="South North story" kind="lines" items={extras.southStory} onChange={(southStory) => writeExtras({ ...extras, southStory })} canEdit={canEdit} />
      <BlockList title="How an engagement runs" kind="steps" items={extras.engagement} onChange={(engagement) => writeExtras({ ...extras, engagement })} canEdit={canEdit} />
      <BlockList title="The first meeting" items={extras.firstMeeting} onChange={(firstMeeting) => writeExtras({ ...extras, firstMeeting })} canEdit={canEdit} />
      <BlockList title="Who this is for" kind="lines" items={extras.who} onChange={(who) => writeExtras({ ...extras, who })} canEdit={canEdit} />
      <BlockList title="What we need from you" kind="lines" items={extras.needFromYou} onChange={(needFromYou) => writeExtras({ ...extras, needFromYou })} canEdit={canEdit} />
      <BlockList title="What we will not do" kind="lines" items={extras.notFor} onChange={(notFor) => writeExtras({ ...extras, notFor })} canEdit={canEdit} />
      <BlockList title="What you leave with" items={extras.outcomes} onChange={(outcomes) => writeExtras({ ...extras, outcomes })} canEdit={canEdit} />
      <BlockList title="Questions before you write" kind="faqs" items={extras.faqs} onChange={(faqs) => writeExtras({ ...extras, faqs })} canEdit={canEdit} />

      {canEdit && (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            saveExtras()
          }}
        >
          <SaveButton saving={saving} label="Save Services sections" />
        </form>
      )}

      <ServiceManager
        showPage={false}
        page={null}
        setPages={setPages}
        items={services}
        canEdit={canEdit}
        saving={saving}
        onSavePage={() => Promise.resolve()}
        onSave={onSaveService}
        onDelete={onDeleteService}
      />

      <GatewayManager
        showPage={false}
        kinds={['support']}
        page={null}
        gateway={gateway}
        setPages={setPages}
        canEdit={canEdit}
        saving={saving}
        onSavePage={() => Promise.resolve()}
        onSave={onSaveGateway}
        onDelete={onDeleteGateway}
      />
    </div>
  )
}
