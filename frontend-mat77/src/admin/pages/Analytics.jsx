import { useEffect, useState } from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { api } from '@/admin/lib/api.js'
import { formatNumber } from '@/admin/lib/format.js'
import ReportDownload from '@/admin/components/ReportDownload.jsx'

export default function Analytics() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [range, setRange] = useState('30')

  useEffect(() => {
    api(`/api/analytics/overview?range=${range}`)
      .then(({ data: next }) => {
        setData(next)
        setError('')
      })
      .catch((err) => setError(err.message))
  }, [range])

  if (error) return <p className="text-red-700">{error}</p>
  if (!data) return <p className="text-[#6b7c72]">Loading analytics…</p>

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#6b7c72] mb-1">Performance</p>
          <h1 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Analytics
          </h1>
        </div>
        <select value={range} onChange={(event) => setRange(event.target.value)} className="h-10 px-3 border border-[#dce6df] bg-white text-sm">
          <option value="1">Today</option>
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
        </select>
      </div>

      <ReportDownload defaultKind="performance" defaultRange={range} />

      <div className="grid sm:grid-cols-3 gap-4">
        <Metric label="Visitors" value={formatNumber(data.visitors?.total)} detail={data.visitors?.change} />
        <Metric label="Avg. engagement" value={data.engagement} />
        <Metric label="Conversion rate" value={data.conversionRate} />
      </div>

      <div className="bg-white border border-[#dce6df] p-5 h-80">
        <h2 className="font-semibold mb-4">Traffic</h2>
        <ResponsiveContainer width="100%" height="85%">
          <AreaChart data={data.series || []}>
            <CartesianGrid stroke="#edf2ef" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(value) => String(value).slice(5)} />
            <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
            <Tooltip />
            <Area type="monotone" dataKey="visitors" stroke="#1a5c2a" fill="#d9efe0" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white border border-[#dce6df] p-5">
          <h2 className="font-semibold mb-4">Sources</h2>
          {(data.sources || []).map((source) => (
            <div key={source.key} className="flex justify-between text-sm py-2 border-b border-[#edf2ef]">
              <span>{source.label}</span>
              <span>{source.percent}% · {formatNumber(source.count)}</span>
            </div>
          ))}
        </div>
        <div className="bg-white border border-[#dce6df] p-5">
          <h2 className="font-semibold mb-4">Top pages</h2>
          {(data.topPages || []).map((page) => (
            <div key={page.path} className="flex justify-between text-sm py-2 border-b border-[#edf2ef] gap-3">
              <span className="truncate">{page.title}</span>
              <span>{formatNumber(page.views)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Metric({ label, value, detail }) {
  return (
    <div className="bg-white border border-[#dce6df] p-5">
      <p className="text-xs tracking-[0.16em] uppercase text-[#6b7c72]">{label}</p>
      <p className="text-3xl font-semibold mt-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{value}</p>
      {detail && <p className="text-sm text-[#6b7c72] mt-2">{detail} vs previous period</p>}
    </div>
  )
}
