import { useEffect } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/admin/context/Auth.jsx'
import Shell from '@/admin/components/Shell.jsx'
import Login from '@/admin/pages/Login.jsx'
import Overview from '@/admin/pages/Overview.jsx'
import Inquiries from '@/admin/pages/Inquiries.jsx'
import Content from '@/admin/pages/Content.jsx'
import Analytics from '@/admin/pages/Analytics.jsx'
import Universities from '@/admin/pages/Universities.jsx'
import Team from '@/admin/pages/Team.jsx'
import Settings from '@/admin/pages/Settings.jsx'
import AssistantChats from '@/admin/pages/AssistantChats.jsx'
import { adminBasename } from '@/admin/host.js'

function Guard() {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f3f6f4] flex items-center justify-center text-[#5b6b63]" role="status">
        Loading workspace…
      </div>
    )
  }
  if (!user) return <Navigate to="/login" replace />
  return <Outlet />
}

export default function AdminApp() {
  useEffect(() => {
    document.title = 'MAT77 Admin'
    const robots = document.head.querySelector('meta[name="robots"]') || document.createElement('meta')
    robots.setAttribute('name', 'robots')
    robots.setAttribute('content', 'noindex, nofollow, noarchive')
    if (!robots.parentNode) document.head.appendChild(robots)

    const root = document.documentElement
    const previousScheme = root.style.colorScheme
    root.classList.add('admin-workspace')
    root.style.colorScheme = 'light'
    return () => {
      root.classList.remove('admin-workspace')
      root.style.colorScheme = previousScheme
    }
  }, [])

  return (
    <BrowserRouter basename={adminBasename()}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<Guard />}>
            <Route element={<Shell />}>
              <Route index element={<Overview />} />
              <Route path="inquiries" element={<Inquiries />} />
              <Route path="inquiries/:id" element={<Inquiries />} />
              <Route path="matt-chats" element={<AssistantChats />} />
              <Route path="matt-chats/:id" element={<AssistantChats />} />
              <Route path="content" element={<Content />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="universities" element={<Universities />} />
              <Route path="team" element={<Team />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
