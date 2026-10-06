import { useEffect, useState } from 'react'
import { downloadFile } from '@/admin/lib/api.js'

const kinds = [
  { id: 'daily', label: 'Daily report' },
  { id: 'performance', label: 'Performance' },
  { id: 'inquiries', label: 'Inquiries' },
  { id: 'traffic', label: 'Traffic' },
  { id: 'universities', label: 'Universities' },
]

const ranges = [
  { id: '1', label: 'Today' },
  { id: '7', label: 'Last 7 days' },
  { id: '30', label: 'Last 30 days' },
  { id: '90', label: 'Last 90 days' },
]

const formats = [
  { id: 'pdf', label: 'PDF' },
  { id: 'doc', label: 'Word' },
  { id: 'csv', label: 'CSV' },
  { id: 'xls', label: 'Excel' },
]

export default function ReportDownload({ defaultKind = 'daily', defaultRange = '1' }) {
  const [kind, setKind] = useState(defaultKind)
  const [range, setRange] = useState(defaultRange)
  const [format, setFormat] = useState('pdf')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setRange(defaultRange)
  }, [defaultRange])

  const download = async () => {
    setBusy(true)
    setError('')
    try {
      await downloadFile(`/api/reports/${kind}.${format}?range=${range}`, `mat77-${kind}.${format}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to download the report')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="bg-white border border-[#dce6df] p-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#6b7c72] mb-1">Reports</p>
          <h2 className="font-semibold">Download a report</h2>
          <p className="text-sm text-[#6b7c72] mt-1">Daily, performance, inquiries, traffic or universities — PDF, Word, CSV or Excel.</p>
        </div>
        <div className="flex flex-wrap gap-2 items-end">
          <label className="text-xs text-[#6b7c72]">
            Report
            <select value={kind} onChange={(event) => setKind(event.target.value)} className="mt-1 block h-10 px-3 border border-[#dce6df] bg-white text-sm min-w-40">
              {kinds.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <label className="text-xs text-[#6b7c72]">
            Period
            <select value={range} onChange={(event) => setRange(event.target.value)} className="mt-1 block h-10 px-3 border border-[#dce6df] bg-white text-sm min-w-36">
              {ranges.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <label className="text-xs text-[#6b7c72]">
            Format
            <select value={format} onChange={(event) => setFormat(event.target.value)} className="mt-1 block h-10 px-3 border border-[#dce6df] bg-white text-sm min-w-28">
              {formats.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <button type="button" onClick={download} disabled={busy} className="h-10 px-4 bg-[#1a5c2a] text-white text-sm disabled:opacity-60">
            {busy ? 'Preparing…' : 'Download'}
          </button>
        </div>
      </div>
      {error && <p className="text-red-700 text-sm mt-3">{error}</p>}
    </div>
  )
}
