import { useEffect, useRef, useState } from 'react'
import { Send, X } from 'lucide-react'
import { askAssistant } from '@/lib/api.js'
import { useSite } from '@/context/SiteData.jsx'
import logo from '@/assets/logo.png'

const WELCOME =
  'Hello, I am Matt. I can help with MAT77 services, study pathways, offices, and how to start. You can ask in English, Kiswahili, French, or Kinyarwanda. If you want simpler words, or a more human answer, just say so.'

const SUGGESTIONS = [
  'What does MAT77 do?',
  'Explain in simple English',
  'Jibu kwa Kiswahili',
  'Réponds en français',
  'Subiza mu Kinyarwanda',
]

function toHistory(messages) {
  return messages
    .filter((item) => item.role === 'user' || item.role === 'assistant')
    .slice(-8)
    .map((item) => ({ role: item.role, content: item.content }))
}

function stamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function MattAssistant() {
  const { goToContact, settings } = useSite()
  const brandLogo = settings?.logo_url || logo
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState([{ role: 'assistant', content: WELCOME, at: stamp() }])
  const listRef = useRef(null)
  const fieldRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const node = listRef.current
    if (node) node.scrollTop = node.scrollHeight
    fieldRef.current?.focus()
  }, [open, messages, busy])

  const send = async (text) => {
    const message = String(text || '').trim()
    if (message.length < 2 || busy) return
    const history = toHistory(messages.filter((item) => item.content !== WELCOME))
    const next = [...messages, { role: 'user', content: message, at: stamp() }]
    setMessages(next)
    setInput('')
    setBusy(true)
    try {
      const result = await askAssistant({
        message,
        history,
        conversationId: window.sessionStorage.getItem('mat77-matt-chat') || undefined,
        pagePath: window.location.pathname,
      })
      if (result.conversationId) {
        window.sessionStorage.setItem('mat77-matt-chat', result.conversationId)
      }
      setMessages([...next, { role: 'assistant', content: result.reply, at: stamp() }])
    } catch (error) {
      setMessages([
        ...next,
        {
          role: 'assistant',
          content:
            error instanceof Error
              ? error.message
              : 'I could not answer just now. Please try again, or write through the Contact page.',
          at: stamp(),
        },
      ])
    } finally {
      setBusy(false)
    }
  }

  const onSubmit = (event) => {
    event.preventDefault()
    send(input)
  }

  return (
    <div className="matt-assistant">
      {open ? (
        <section className="matt-panel" aria-label="Matt, MAT77 assistant">
          <header className="matt-header">
            <div className="matt-identity">
              <span className="matt-avatar">
                <img src={brandLogo} alt="" />
                <span className="matt-online" aria-hidden="true" />
              </span>
              <div>
                <h2>Matt</h2>
                <p className="matt-kicker">Online · usually replies in seconds</p>
              </div>
            </div>
            <button type="button" className="matt-icon-btn" onClick={() => setOpen(false)} aria-label="Close Matt">
              <X size={18} />
            </button>
          </header>
          <div className="matt-list" ref={listRef}>
            {messages.map((item, index) => (
              <div key={`${item.role}-${index}`} className={`matt-row matt-row-${item.role}`}>
                {item.role === 'assistant' ? (
                  <span className="matt-mini-avatar">
                    <img src={brandLogo} alt="" />
                  </span>
                ) : null}
                <div className={`matt-msg matt-msg-${item.role}`}>
                  {String(item.content)
                    .split(/\n+/)
                    .filter(Boolean)
                    .map((line, lineIndex) => (
                      <p key={lineIndex}>{line}</p>
                    ))}
                  <span className="matt-time">{item.at}</span>
                </div>
              </div>
            ))}
            {busy ? (
              <div className="matt-row matt-row-assistant">
                <span className="matt-mini-avatar">
                  <img src={brandLogo} alt="" />
                </span>
                <div className="matt-msg matt-msg-assistant matt-typing" aria-live="polite">
                  <span className="matt-dots" aria-label="Matt is writing">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              </div>
            ) : null}
            {messages.length === 1 && !busy ? (
              <div className="matt-suggestions">
                {SUGGESTIONS.map((prompt) => (
                  <button key={prompt} type="button" onClick={() => send(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <form className="matt-form" onSubmit={onSubmit}>
            <label className="sr-only" htmlFor="matt-question">
              Ask Matt
            </label>
            <input
              id="matt-question"
              ref={fieldRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask in English, Kiswahili, French, or Kinyarwanda…"
              maxLength={1000}
              autoComplete="off"
            />
            <button type="submit" disabled={busy || input.trim().length < 2} aria-label="Send">
              <Send size={16} />
            </button>
          </form>
          <div className="matt-footer">
            <button type="button" className="matt-contact" onClick={() => goToContact()}>
              Write to the team
            </button>
            <span>MAT77 assistant</span>
          </div>
        </section>
      ) : null}
      <button
        type="button"
        className={`matt-launch ${open ? 'matt-launch-open' : ''}`}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? 'Close Matt' : 'Ask Matt'}
      >
        {open ? (
          <X size={22} />
        ) : (
          <>
            <span className="matt-launch-avatar">
              <img src={brandLogo} alt="" />
            </span>
            <span className="matt-launch-copy">
              <strong>Ask Matt</strong>
              <em>Online now</em>
            </span>
          </>
        )}
      </button>
    </div>
  )
}
