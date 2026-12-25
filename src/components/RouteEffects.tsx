import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import meta from '../pages/meta.json'

const pageMeta: Record<string, { title: string; description: string }> = meta

/** How far down the visitor was, for each step of the browser history. Survives a reload. */
const STORE = 'scroll-positions'
const positions: Record<string, number> = (() => {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) ?? '{}')
  } catch {
    return {}
  }
})()

/** True when this page load is a reload, or a return from another site with Back. */
const reopened = () => {
  const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  return entry?.type === 'reload' || entry?.type === 'back_forward'
}

/** On every page change: scroll to the right place and set the tab title. */
export default function RouteEffects() {
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const lastPath = useRef<string | null>(null)

  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual'
    const firstLoad = lastPath.current === null
    const samePage = lastPath.current === pathname
    lastPath.current = pathname

    const returning = type === 'POP' && (!firstLoad || reopened())
    const saved = returning ? positions[key] : undefined
    const target = hash ? document.getElementById(hash.slice(1)) : null

    if (saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' })
    } else if (target) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: samePage && !calm ? 'smooth' : 'instant' })
    } else if (!firstLoad) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    const remember = () => {
      positions[key] = window.scrollY
    }
    const store = () => {
      try {
        sessionStorage.setItem(STORE, JSON.stringify(positions))
      } catch {
        // storage can be switched off; Back and Forward still work without it
      }
    }
    window.addEventListener('scroll', remember, { passive: true })
    window.addEventListener('pagehide', store)
    return () => {
      window.removeEventListener('scroll', remember)
      window.removeEventListener('pagehide', store)
    }
  }, [pathname, hash, key, type])

  useEffect(() => {
    document.title = (pageMeta[pathname.replace(/\/+$/, '') || '/'] ?? pageMeta['/']).title
  }, [pathname])

  return null
}
