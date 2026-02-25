import { useEffect, useRef, useState } from 'react'
import { entries } from './data/entries'
import Index from './components/Index'
import DottedTimelineNav from './components/DottedTimelineNav'
import TimelineSection from './components/TimelineSection'

export default function App() {
  const [activeId, setActiveId] = useState<string | null>(entries[0]?.id ?? null)
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map())

  useEffect(() => {
    const updateScrollProgress = () => {
      if (sectionRefs.current.size === 0) {
        entries.forEach((entry) => {
          const el = document.getElementById(entry.id)
          if (el) sectionRefs.current.set(entry.id, el)
        })
      }
      const vh = window.innerHeight
      const scrollY = window.scrollY
      let progress = 0
      for (const entry of entries) {
        const el = sectionRefs.current.get(entry.id)
        if (!el) continue
        const top = el.offsetTop
        const height = el.offsetHeight
        const stickRange = Math.max(height - vh, 1)
        if (scrollY < top) break
        if (scrollY < top + stickRange) {
          progress = (scrollY - top) / stickRange
          break
        }
        progress = 1
      }
      document.documentElement.style.setProperty('--scroll-progress', String(progress))
    }

    updateScrollProgress()
    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    window.addEventListener('resize', updateScrollProgress)
    return () => {
      window.removeEventListener('scroll', updateScrollProgress)
      window.removeEventListener('resize', updateScrollProgress)
    }
  }, [])

  useEffect(() => {
    const rootMargin = '-35% 0px -35% 0px'
    const threshold = 0

    const observer = new IntersectionObserver(
      (entriesList) => {
        let bestRatio = 0
        let winningId: string | null = null
        entriesList.forEach((e) => {
          const id = (e.target as HTMLElement).id
          if (id && e.intersectionRatio > 0 && e.intersectionRatio > bestRatio) {
            bestRatio = e.intersectionRatio
            winningId = id
          }
        })
        if (winningId) setActiveId(winningId)
      },
      { root: null, rootMargin, threshold }
    )

    entries.forEach((entry) => {
      const el = document.getElementById(entry.id)
      if (el) {
        sectionRefs.current.set(entry.id, el)
        observer.observe(el)
      }
    })

    return () => {
      sectionRefs.current.forEach((el) => observer.unobserve(el))
      sectionRefs.current.clear()
    }
  }, [])

  const handleDotClick = (id: string) => {
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="app">
      <DottedTimelineNav
        entries={entries}
        activeId={activeId}
        onDotClick={handleDotClick}
      />
      <div className="grain-overlay scanlines" />
      <div className="scroll-progress" aria-hidden />
      <main className="app__main">
        <Index entries={entries} />
        <div className="timeline">
          {entries.map((entry) => (
            <TimelineSection key={entry.id} entry={entry} />
          ))}
        </div>
      </main>
    </div>
  )
}
