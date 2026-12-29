import Link from 'next/link'
import { Arrow } from '@/components/arrow'
import { Logo } from '@/components/logo'

type LandingEntry = {
  label: string
  href: string
  note: string
  tone: 'charcoal' | 'rust' | 'paper' | 'clay'
  image: string
}

const entries: LandingEntry[] = [
  {
    label: 'Work',
    href: '/works',
    note: 'The current hang',
    tone: 'charcoal',
    image: '/artwork/works/crimson-reverie.jpg',
  },
  {
    label: 'Spaces',
    href: '/spaces',
    note: 'Homes & offices',
    tone: 'rust',
    image: '/artwork/works/golden-threads.jpg',
  },
  {
    label: 'Calendar',
    href: '/calendar',
    note: 'Talks, openings, dates',
    tone: 'paper',
    image: '/artwork/works/fractured-light.jpg',
  },
  {
    label: 'Contact',
    href: '/contact',
    note: 'Plan a visit',
    tone: 'clay',
    image: '/artwork/works/punjab-fields.jpg',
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

          <Link className="landing__enter" href="/works">
            Enter the gallery <Arrow />
          </Link>
        </div>
      </div>

      <nav className="landing__rail" aria-label="Gallery sections">
        {entries.map((entry, i) => (
          <Link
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

            <span className="landing-bar__label">{entry.label}</span>

            <span className="landing-bar__note" aria-hidden="true">
              {entry.note}
            </span>

            <span className="landing-bar__go" aria-hidden="true">
              View <Arrow />
            </span>
          </Link>
        ))}
      </nav>
    </section>
  )
}
