import { useEffect, useState } from 'react'
import { api, uploadFile } from '@/admin/lib/api.js'
import { sampleLibrary } from '@/admin/lib/sampleLibrary.js'
import { mediaUrl } from '@/lib/mediaUrl.js'

export default function MediaField({
  label,
  value,
  accept = 'image/*,video/mp4,video/webm',
  onChange,
  disabled,
  library = 'all',
}) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)
  const [uploaded, setUploaded] = useState([])
  const wantsVideo = String(accept).includes('video')
  const wantsImage = String(accept).includes('image') || accept === 'image/*'
  const isVideo = typeof value === 'string' && /\.(mp4|webm|mov)(\?|$)/i.test(value)

  const samples = sampleLibrary.filter((item) => {
    if (library === 'image' || (!wantsVideo && wantsImage)) return item.kind === 'image'
    if (library === 'video' || (wantsVideo && !wantsImage)) return item.kind === 'video'
    return true
  })

  useEffect(() => {
    if (!open) return
    api('/api/media')
      .then(({ data }) => setUploaded(data || []))
      .catch(() => setUploaded([]))
  }, [open])

  const handleFile = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setBusy(true)
    setError('')
    try {
      const media = await uploadFile(file)
      onChange(media.url)
      setOpen(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setBusy(false)
    }
  }

  const choose = (url) => {
    onChange(url)
    setOpen(false)
  }

  const uploadedForKind = uploaded.filter((item) => {
    if (wantsVideo && !wantsImage) return item.kind === 'video'
    if (wantsImage && !wantsVideo) return item.kind === 'image'
    return true
  })

  return (
    <div className="text-sm">
      <p className="text-[#6b7c72] mb-1">{label}</p>
      {value && (
        <div className="mb-2 bg-[#f3f6f4] border border-[#dce6df] p-2">
          {isVideo ? (
            <video src={mediaUrl(value)} className="w-full max-h-40" controls />
          ) : (
            <img src={mediaUrl(value)} alt="" className="max-h-40 max-w-full object-cover" />
          )}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen(true)}
          className="h-10 px-3 border border-[#dce6df] bg-white text-sm disabled:opacity-50"
        >
          Choose from library
        </button>
        <label className={`h-10 px-3 border border-[#1a5c2a] bg-[#1a5c2a] text-white flex items-center text-sm cursor-pointer ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
          {busy ? 'Uploading…' : 'Upload from PC'}
          <input type="file" accept={accept} className="hidden" disabled={disabled || busy} onChange={handleFile} />
        </label>
        {value && !disabled && (
          <button type="button" className="h-10 px-3 border border-[#dce6df] text-sm" onClick={() => onChange('')}>
            Remove
          </button>
        )}
      </div>
      {error && <p className="text-red-700 text-xs mt-1">{error}</p>}

      {open && (
        <div className="fixed inset-0 z-[90] bg-black/40 flex items-start justify-center overflow-y-auto p-6" role="dialog" aria-label="Media library">
          <div className="bg-white text-[#14241a] w-full max-w-5xl my-8 border border-[#dce6df]" style={{ colorScheme: 'light' }}>
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#dce6df]">
              <div>
                <h3 className="font-semibold text-lg" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Media library</h3>
                <p className="text-sm text-[#6b7c72]">Pick a sample that fits the MAT77 look, or upload your own file.</p>
              </div>
              <button type="button" className="h-9 px-3 border border-[#dce6df] text-sm" onClick={() => setOpen(false)}>Close</button>
            </div>

            <div className="px-5 py-4 border-b border-[#edf2ef] flex flex-wrap gap-2">
              <label className="h-10 px-3 border border-[#1a5c2a] bg-[#1a5c2a] text-white flex items-center text-sm cursor-pointer">
                {busy ? 'Uploading…' : 'Upload from this computer'}
                <input type="file" accept={accept} className="hidden" disabled={busy} onChange={handleFile} />
              </label>
            </div>

            <div className="px-5 py-5 space-y-6">
              <div>
                <h4 className="text-xs tracking-[0.2em] uppercase text-[#6b7c72] mb-3">Prepared for welcome and pages</h4>
                {samples.length ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {samples.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => choose(item.url)}
                        className={`text-left border ${value === item.url ? 'border-[#1a5c2a] ring-1 ring-[#1a5c2a]' : 'border-[#dce6df]'} hover:border-[#1a5c2a] bg-[#f8faf8]`}
                      >
                        {item.kind === 'video' ? (
                          <video src={item.url} poster={item.poster} className="w-full h-28 object-cover bg-black" muted playsInline />
                        ) : (
                          <img src={item.url} alt="" className="w-full h-28 object-cover" />
                        )}
                        <span className="block px-2 py-2">
                          <span className="block text-sm font-medium">{item.title}</span>
                          <span className="block text-xs text-[#6b7c72]">{item.blurb}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#6b7c72]">No prepared videos yet. Upload a clip from your computer.</p>
                )}
              </div>

              <div>
                <h4 className="text-xs tracking-[0.2em] uppercase text-[#6b7c72] mb-3">Uploaded from this computer</h4>
                {uploadedForKind.length ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {uploadedForKind.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => choose(item.url)}
                        className={`text-left border ${value === item.url ? 'border-[#1a5c2a]' : 'border-[#dce6df]'} hover:border-[#1a5c2a]`}
                      >
                        {item.kind === 'video' ? (
                          <video src={mediaUrl(item.url)} className="w-full h-28 object-cover bg-black" muted playsInline />
                        ) : (
                          <img src={mediaUrl(item.url)} alt="" className="w-full h-28 object-cover" />
                        )}
                        <span className="block px-2 py-2 text-xs truncate">{item.originalName}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#6b7c72]">Nothing uploaded yet. Use Upload from PC if these samples are not what you need.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
