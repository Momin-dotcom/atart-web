import { Arrow } from '@/components/arrow'
import { Logo } from '@/components/logo'

type LandingEntry = {
  label: string
  index: string
  href: string
  note: string
  tone: 'charcoal' | 'rust' | 'paper' | 'clay'
  image: string
}

const entries: LandingEntry[] = [
  {
    label: 'Work',
    index: '01',
    href: '#works',
    note: 'The current hang',
    tone: 'charcoal',
    image: '/artwork/works/word-and-colour.jpg',
  },
  {
    label: 'Story',
    index: '02',
    href: '#about',
    note: 'About the gallery',
    tone: 'rust',
    image: '/artwork/works/the-weaver.jpg',
  },
  {
    label: 'Calendar',
    index: '03',
    href: '#programme',
    note: 'Talks, openings, dates',
    tone: 'paper',
    image: '/artwork/works/clock-tower-at-dusk.jpg',
  },
  {
    label: 'Contact',
    index: '04',
    href: '#visit',
    note: 'Plan a visit',
    tone: 'clay',
    image: '/artwork/gallery-interior.jpg',
  },
]

export function Landing() {
  return (
    <section className="landing" id="top" aria-labelledby="landing-title">
      <div className="landing__panel">
        <div className="landing__top">
          <a
            href="#top"
            className="landing__brand"
            aria-label="AT Art Gallery, top of page"
          >
            <Logo />
          </a>
        </div>

        <div className="landing__copy">
          <h1 className="landing__title" id="landing-title">
            Follow
            <br />
            the art<span aria-hidden="true">.</span>
          </h1>

          <a className="landing__enter" href="#works">
            Enter the gallery <Arrow />
          </a>
        </div>
      </div>

      <nav className="landing__rail" aria-label="Gallery sections">
        {entries.map((entry, i) => (
          <a
            key={entry.href}
            className={`landing-bar landing-bar--${entry.tone}`}
            href={entry.href}
            style={{ animationDelay: `${140 + i * 90}ms` }}
          >
            <img
              className="landing-bar__img"
              src={entry.image}
              alt=""
              aria-hidden="true"
              loading="eager"
            />
            <span className="landing-bar__wash" aria-hidden="true" />
            <span className="landing-bar__scrim" aria-hidden="true" />

            <span className="landing-bar__index" aria-hidden="true">
              {entry.index}
            </span>

            <span className="landing-bar__label">{entry.label}</span>

            <span className="landing-bar__note" aria-hidden="true">
              {entry.note}
            </span>

            <span className="landing-bar__go" aria-hidden="true">
              View <Arrow />
            </span>
          </a>
        ))}
      </nav>
    </section>
  )
}
