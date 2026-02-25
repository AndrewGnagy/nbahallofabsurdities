import type { Entry } from '../data/entries'

const VARIANT_CLASS: Record<NonNullable<Entry['backgroundVariant']>, string> = {
  'jersey-mesh': 'bg-jersey-mesh',
  'hardwood-floor': 'bg-hardwood-floor',
  'court-lines': 'bg-court-lines',
  'dark-gradient': 'bg-dark-gradient',
  spotlight: 'bg-spotlight',
}

const DEFAULT_VARIANT: NonNullable<Entry['backgroundVariant']> = 'hardwood-floor'

type TimelineSectionProps = {
  entry: Entry
}

function getStickyBgClass(entry: Entry): string {
  if (entry.backgroundImage) return 'timeline-section__sticky-bg'
  const variant = entry.backgroundVariant ?? DEFAULT_VARIANT
  return `timeline-section__sticky-bg ${VARIANT_CLASS[variant]}`
}

export default function TimelineSection({ entry }: TimelineSectionProps) {
  return (
    <section id={entry.id} className="timeline-section" aria-labelledby={`title-${entry.id}`}>
      <div
        className={getStickyBgClass(entry)}
        style={entry.backgroundImage ? { backgroundImage: `url(${entry.backgroundImage})` } : undefined}
        aria-hidden
      />
      <div className="timeline-section__content">
        <article className="timeline-entry">
          <time className="timeline-entry__date" dateTime={entry.date}>
            {entry.date}
          </time>
          <h2 id={`title-${entry.id}`} className="timeline-entry__title">
            {entry.title}
          </h2>
          {entry.media && (
            <div className="timeline-entry__media">
              {entry.media.type === 'video' ? (
                <iframe
                  src={entry.media.url}
                  title={`Video: ${entry.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="timeline-entry__embed"
                />
              ) : (
                <img
                  src={entry.media.url}
                  alt={`Clip: ${entry.title}`}
                  loading="lazy"
                  className="timeline-entry__img"
                />
              )}
            </div>
          )}
          <p className="timeline-entry__description">{entry.description}</p>
        </article>
      </div>
    </section>
  )
}
