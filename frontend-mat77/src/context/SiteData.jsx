import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { fetchSite } from '@/lib/api.js'
import { fallbackSite } from '@/lib/fallbackSite.js'
import { sectionPaths, servicePath, wingPath } from '@/lib/pageRoutes.js'

const SiteDataContext = createContext(null)

export function SiteDataProvider({ children }) {
  const [data, setData] = useState(fallbackSite)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [preferredInterest, setPreferredInterest] = useState('')
  const [activeWing, setActiveWing] = useState(null)
  const [activeService, setActiveService] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  const load = async () => {
    setLoading(true)
    setError(null)
    const started = Date.now()
    try {
      const site = await fetchSite()
      setData(site)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load site content')
    } finally {
      const wait = Math.max(0, 380 - (Date.now() - started))
      window.setTimeout(() => setLoading(false), wait)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const goTo = (id) => {
    const path = sectionPaths[id] || '/'
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    navigate(path)
  }

  const openWing = (wingId) => {
    setActiveWing(wingId)
    setActiveService(null)
    navigate(wingPath(wingId))
  }

  const openService = (wingId, slug) => {
    setActiveWing(wingId)
    setActiveService(slug)
    navigate(servicePath(wingId, slug))
  }

  const goToContact = (interest) => {
    if (interest) setPreferredInterest(interest)
    navigate('/contact')
  }

  const value = useMemo(() => {
    const pages = Object.fromEntries((data?.pages ?? []).map((page) => [page.slug, page]))
    return {
      loading,
      error,
      reload: load,
      settings: data?.settings ?? {},
      offices: data?.offices ?? [],
      stats: data?.stats ?? [],
      services: data?.services ?? [],
      partners: data?.partners ?? [],
      slides: data?.slides ?? [],
      pages,
      gateway: data?.gateway ?? { support: [], process: [], why: [] },
      preferredInterest,
      setPreferredInterest,
      activeWing,
      activeService,
      setActiveWing,
      setActiveService,
      openWing,
      openService,
      goToContact,
      goHomeSection: goTo,
      goTo,
    }
  }, [data, error, loading, preferredInterest, activeWing, activeService, location.pathname, navigate])

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>
}

export function useSite() {
  const context = useContext(SiteDataContext)
  if (!context) throw new Error('useSite must be used within SiteDataProvider')
  return context
}
