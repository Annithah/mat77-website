import { useEffect, useMemo, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  Bell,
  FileText,
  GraduationCap,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  MessageCircle,
  Settings,
  Shield,
  X,
} from 'lucide-react'
import logo from '@/assets/logo.png'
import { useAuth } from '@/admin/context/Auth.jsx'
import { api } from '@/admin/lib/api.js'

const nav = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/inquiries', label: 'Student inquiries', icon: Inbox },
  { to: '/matt-chats', label: 'Matt chats', icon: MessageCircle },
  { to: '/content', label: 'Website content', icon: FileText },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/universities', label: 'University partners', icon: GraduationCap },
  { to: '/team', label: 'Team access', icon: Shield },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Shell() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(null)
  const [notifications, setNotifications] = useState([])
  const [unread, setUnread] = useState(0)
  const [showNotes, setShowNotes] = useState(false)

  useEffect(() => {
    api('/api/notifications')
      .then(({ data, meta }) => {
        setNotifications(data || [])
        setUnread(meta.unread || 0)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!query.trim()) {
      setResults(null)
      return
    }
    const timer = setTimeout(() => {
      api(`/api/search?q=${encodeURIComponent(query.trim())}`)
        .then(({ data }) => setResults(data))
        .catch(() => setResults(null))
    }, 250)
    return () => clearTimeout(timer)
  }, [query])

  const markAllRead = async () => {
    await api('/api/notifications/read-all', { method: 'PATCH', body: {} })
    setUnread(0)
    setNotifications((current) => current.map((item) => ({ ...item, isRead: true })))
  }

  const signOut = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  const links = useMemo(
    () =>
      nav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={() => setMobileOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 text-sm tracking-wide transition-colors ${
              isActive ? 'bg-[#1a5c2a] text-white' : 'text-white/65 hover:text-white hover:bg-white/5'
            }`
          }
        >
          <item.icon size={16} />
          {item.label}
        </NavLink>
      )),
    [],
  )

  return (
    <div className="min-h-screen bg-[#f3f6f4] text-[#14241a]">
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#071a0e] text-white flex flex-col transition-transform md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="h-8 w-auto" />
            <div>
              <p className="text-sm font-medium">MAT77</p>
              <p className="text-[10px] tracking-[0.18em] uppercase text-white/40">Admin</p>
            </div>
          </div>
          <button type="button" className="md:hidden text-white/70" onClick={() => setMobileOpen(false)} aria-label="Close sidebar">
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 p-3 space-y-1">{links}</nav>
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 bg-[#1a5c2a] flex items-center justify-center text-xs font-semibold">
              {user?.initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm truncate">{user?.fullName}</p>
              <p className="text-[11px] text-white/40 truncate">{user?.role}</p>
            </div>
            <button type="button" onClick={signOut} className="text-white/50 hover:text-white" aria-label="Sign out">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      <div className="md:pl-64">
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur border-b border-[#dce6df] px-4 md:px-8 flex items-center gap-3">
          <button type="button" className="md:hidden p-2" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu size={18} />
          </button>
          <div className="relative flex-1 max-w-xl">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a8b81]" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search inquiries, Matt chats, pages, team…"
              className="w-full h-10 pl-10 pr-3 bg-[#f3f6f4] border border-[#dce6df] text-sm outline-none focus:border-[#2d7a3a]"
            />
            {results && (
              <div className="absolute top-12 left-0 right-0 bg-white border border-[#dce6df] shadow-lg p-3 text-sm z-30">
                <ResultGroup title="Inquiries" items={results.inquiries} onPick={(item) => { navigate(`/inquiries/${item.id}`); setQuery(''); setResults(null) }} label={(item) => item.name} />
                <ResultGroup title="Matt chats" items={results.assistantChats} onPick={(item) => { navigate(`/matt-chats/${item.id}`); setQuery(''); setResults(null) }} label={(item) => item.preview} />
                <ResultGroup title="Pages" items={results.pages} onPick={() => { navigate('/content'); setQuery(''); setResults(null) }} label={(item) => item.title} />
                <ResultGroup title="Team" items={results.users} onPick={() => { navigate('/team'); setQuery(''); setResults(null) }} label={(item) => item.fullName} />
              </div>
            )}
          </div>
          <div className="relative">
            <button type="button" onClick={() => setShowNotes((open) => !open)} className="relative p-2 text-[#4d5f55]" aria-label="Notifications">
              <Bell size={18} />
              {unread > 0 && (
                <span className="absolute top-1 right-1 h-4 min-w-4 px-1 bg-[#1a5c2a] text-white text-[10px] rounded-full">
                  {unread}
                </span>
              )}
            </button>
            {showNotes && (
              <div className="absolute right-0 top-12 w-80 bg-white border border-[#dce6df] shadow-lg p-3 z-30">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium">Notifications</p>
                  <button type="button" className="text-xs text-[#1a5c2a]" onClick={markAllRead}>
                    Mark all read
                  </button>
                </div>
                <div className="max-h-80 overflow-auto space-y-2">
                  {notifications.length === 0 && <p className="text-sm text-[#6b7c72] py-4">No notifications yet.</p>}
                  {notifications.map((item) => (
                    <div key={item.id} className={`p-2 text-sm ${item.isRead ? 'text-[#6b7c72]' : 'bg-[#f3f6f4]'}`}>
                      <p className="font-medium text-[#14241a]">{item.title}</p>
                      <p className="text-xs mt-1">{item.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>
        <main className="p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function ResultGroup({ title, items, onPick, label }) {
  if (!items?.length) return null
  return (
    <div className="mb-3 last:mb-0">
      <p className="text-[11px] uppercase tracking-wider text-[#7a8b81] mb-1">{title}</p>
      {items.map((item) => (
        <button key={item.id || item.slug} type="button" onClick={() => onPick(item)} className="block w-full text-left px-2 py-1.5 hover:bg-[#f3f6f4]">
          {label(item)}
        </button>
      ))}
    </div>
  )
}
