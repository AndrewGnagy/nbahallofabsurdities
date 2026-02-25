import type { Entry } from '../data/entries'

type IndexProps = {
  entries: Entry[]
}

export default function Index({ entries }: IndexProps) {
  return (
    <header className="index">
      <h1 className="index__title">NBA Hall of Absurdities</h1>
      <p className="index__subtitle">Moments that defined (or defied) the game.</p>
      <nav className="index__nav" aria-label="Jump to moment">
        <ul className="index__list">
          {entries.map((entry) => (
            <li key={entry.id} className="index__item">
              <a href={`#${entry.id}`} className="index__link">
                <span className="index__date">{entry.date}</span>
                <span className="index__label">{entry.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
