import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

const sizes = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
}

export function formSnapshot(value) {
  try {
    return JSON.stringify(value ?? null)
  } catch {
    return ''
  }
}

export function confirmCloseModal(dirty) {
  if (!dirty) return true
  return window.confirm('You have unsaved changes. Close without saving?')
}

export function ModalCancel({ onClick, dirty = false, children = 'Cancel' }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (!confirmCloseModal(dirty)) return
        onClick()
      }}
      className="h-10 px-4 border border-[#dce6df] bg-white text-[#14241a] text-sm rounded-lg hover:bg-[#f3f6f4]"
    >
      {children}
    </button>
  )
}

export default function Modal({
  open,
  title,
  subtitle,
  onClose,
  dirty = false,
  size = 'lg',
  children,
}) {
  const titleId = useId()
  const dialogRef = useRef(null)
  const lastFocus = useRef(null)

  const requestClose = () => {
    if (!confirmCloseModal(dirty)) return
    onClose()
  }

  useEffect(() => {
    if (!open) return undefined
    lastFocus.current = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const frame = window.requestAnimationFrame(() => dialogRef.current?.focus())
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        requestClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const nodes = [...dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )].filter((node) => node.getAttribute('aria-hidden') !== 'true')
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      if (lastFocus.current && typeof lastFocus.current.focus === 'function') {
        lastFocus.current.focus()
      }
    }
  }, [open, dirty, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6">
      <button
        type="button"
        aria-label="Close dialog"
        className="absolute inset-0 bg-[#030f07]/55"
        onClick={requestClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        style={{ colorScheme: 'light' }}
        className={`relative w-full ${sizes[size] || sizes.lg} max-h-[90vh] flex flex-col bg-white text-[#14241a] border border-[#dce6df] rounded-2xl shadow-2xl outline-none`}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#edf2ef] shrink-0">
          <div className="min-w-0">
            <h2 id={titleId} className="text-lg font-semibold leading-snug text-[#14241a]">
              {title}
            </h2>
            {subtitle ? <p className="text-sm text-[#6b7c72] mt-1">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close"
            className="h-9 w-9 shrink-0 inline-flex items-center justify-center rounded-lg border border-[#dce6df] text-[#5b6b63] hover:bg-[#f3f6f4]"
          >
            <X size={16} />
          </button>
        </div>
        <div className="min-h-0 overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
