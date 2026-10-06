import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { api } from '@/admin/lib/api.js'
import { avatarTones, changeDirection, formatNumber, statusClass } from '@/admin/lib/format.js'
import ReportDownload from '@/admin/components/ReportDownload.jsx'

export default function Overview() {
  const navigate = useNavigate()
  const [overview, setOverview] = useState(null)
  const [error, setError] = useState('')
  const [range, setRange] = useState('30')

  useEffect(() => {
    let active = true
    api(`/api/dashboard/overview?range=${range}`)
      .then(({ data }) => {
        if (active) {
          setOverview(data)
          setError('')
        }
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
    return () => {
      active = false
    }
  }, [range])

  if (error) return <p className="text-red-700">{error}</p>
  if (!overview) return <p className="text-[#6b7c72]">Loading overview…</p>

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#6b7c72] mb-1">Workspace</p>
          <h1 className="text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Overview
          </h1>
        </div>
        <select
          value={range}
          onChange={(event) => setRange(event.target.value)}
          className="h-10 px-3 border border-[#dce6df] bg-white text-sm"
        >
          <option value="1">Today</option>
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
        </select>
      </div>

      <ReportDownload defaultKind="daily" defaultRange={range} />

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {overview.metrics.map((metric) => {
          const direction = changeDirection(metric.change)
          return (
            <div key={metric.label} className="bg-white border border-[#dce6df] p-5">
              <p className="text-xs tracking-[0.16em] uppercase text-[#6b7c72]">{metric.label}</p>
              <p className="text-3xl font-semibold mt-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                {metric.value}
              </p>
              <p className={`text-sm mt-2 ${direction === 'up' ? 'text-[#1a5c2a]' : direction === 'down' ? 'text-[#9b2c2c]' : 'text-[#6b7c72]'}`}>
                {metric.change} {metric.detail}
              </p>
            </div>
          )
        })}
      </div>

      <div className="grid xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white border border-[#dce6df] p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold">Website traffic</h2>
              <p className="text-sm text-[#6b7c72]">
                {formatNumber(overview.traffic.total)} visitors · {overview.traffic.change}
              </p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={overview.traffic.series}>
                <defs>
                  <linearGradient id="trafficFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2d7a3a" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#2d7a3a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#edf2ef" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(value) => value.slice(5)} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip />
                <Area type="monotone" dataKey="visitors" stroke="#1a5c2a" fill="url(#trafficFill)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-[#dce6df] p-5">
          <h2 className="font-semibold mb-4">Traffic sources</h2>
          <div className="space-y-4">
            {(overview.sources || []).map((source) => (
              <div key={source.key}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{source.label}</span>
                  <span className="text-[#6b7c72]">{source.percent}%</span>
                </div>
                <div className="h-1.5 bg-[#edf2ef]">
                  <div className="h-full bg-[#2d7a3a]" style={{ width: `${source.percent}%` }} />
                </div>
              </div>
            ))}
            {!overview.sources?.length && <p className="text-sm text-[#6b7c72]">No traffic yet.</p>}
          </div>
        </div>
      </div>

      <div className="grid xl:grid-cols-2 gap-4">
        <div className="bg-white border border-[#dce6df] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Latest inquiries</h2>
            <button type="button" className="text-sm text-[#1a5c2a]" onClick={() => navigate('/inquiries')}>
              View all
            </button>
          </div>
          <div className="space-y-3">
            {(overview.latestInquiries || []).map((inquiry) => (
              <button
                key={inquiry.id}
                type="button"
                onClick={() => navigate(`/inquiries/${inquiry.id}`)}
                className="w-full flex items-center gap-3 text-left hover:bg-[#f3f6f4] p-2"
              >
                <span className={`h-9 w-9 flex items-center justify-center text-xs font-semibold ${avatarTones[inquiry.tone] || avatarTones.sage}`}>
                  {inquiry.initials}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-medium truncate">{inquiry.name}</span>
                  <span className="block text-xs text-[#6b7c72] truncate">{inquiry.interest}</span>
                </span>
                <span className={`text-[11px] px-2 py-1 ${statusClass(inquiry.status)}`}>{inquiry.status}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#dce6df] p-5">
          <h2 className="font-semibold mb-4">Top pages</h2>
          <div className="space-y-3">
            {(overview.topPages || []).map((page) => (
              <div key={page.path} className="flex items-center gap-3 text-sm">
                <span className="text-[#6b7c72] w-6">{page.rank}</span>
                <span className="flex-1 truncate">{page.title}</span>
                <span className="text-[#6b7c72]">{formatNumber(page.views)}</span>
              </div>
            ))}
            {!overview.topPages?.length && <p className="text-sm text-[#6b7c72]">No page views yet.</p>}
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#dce6df] p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Latest Matt chats</h2>
          <button type="button" className="text-sm text-[#1a5c2a]" onClick={() => navigate('/matt-chats')}>
            View all
          </button>
        </div>
        <div className="space-y-3">
          {(overview.latestAssistantChats || []).map((chat) => (
            <button
              key={chat.id}
              type="button"
              onClick={() => navigate(`/matt-chats/${chat.id}`)}
              className="w-full flex items-center gap-3 text-left hover:bg-[#f3f6f4] p-2"
            >
              <span className="flex-1 min-w-0">
                <span className="block font-medium truncate">{chat.preview || 'Matt chat'}</span>
                <span className="block text-xs text-[#6b7c72]">{chat.messageCount} messages</span>
              </span>
              <span className={`text-[11px] px-2 py-1 ${statusClass(chat.status)}`}>{chat.status}</span>
            </button>
          ))}
          {!overview.latestAssistantChats?.length && (
            <p className="text-sm text-[#6b7c72]">No Matt chats yet. They appear when a visitor uses Ask Matt.</p>
          )}
        </div>
      </div>
    </div>
  )
}
