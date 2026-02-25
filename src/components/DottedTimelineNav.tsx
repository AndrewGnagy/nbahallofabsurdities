import type { Entry } from '../data/entries'

type DottedTimelineNavProps = {
  entries: Entry[]
  activeId: string | null
  onDotClick?: (id: string) => void
}

export default function DottedTimelineNav({
  entries,
  activeId,
  onDotClick,
}: DottedTimelineNavProps) {
  return (
    <nav
      className="dotted-nav"
      aria-label="Timeline navigation"
    >
      <div className="dotted-nav__line" aria-hidden />
      <ul className="dotted-nav__list">
        {entries.map((entry) => {
          const isActive = activeId === entry.id
          return (
            <li key={entry.id} className="dotted-nav__item">
              <a
                href={`#${entry.id}`}
                className={`dotted-nav__dot ${isActive ? 'dotted-nav__dot--active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                aria-label={`Go to ${entry.title}`}
                title={`${entry.date} – ${entry.title}`}
                onClick={(e) => {
                  if (onDotClick) {
                    e.preventDefault()
                    onDotClick(entry.id)
                  }
                }}
              >
                <span className="dotted-nav__dot-inner" />
                <span className="dotted-nav__tooltip" role="tooltip">
                  <span className="dotted-nav__tooltip-date">{entry.date}</span>
                  <span className="dotted-nav__tooltip-title">{entry.title}</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
