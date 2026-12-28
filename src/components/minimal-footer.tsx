import Link from 'next/link'
import { galleryInfo } from '@/lib/gallery-data'

export function MinimalFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="minimal-footer">
      <div className="minimal-footer__inner">
        <div className="minimal-footer__brand">
          <strong>{galleryInfo.name}</strong>
          <span>
            {galleryInfo.shortAddress}, {galleryInfo.city}
          </span>
        </div>

        <nav className="minimal-footer__nav" aria-label="Footer navigation">
          <Link href="/works">Works</Link>
          <Link href="/spaces">Spaces</Link>
          <Link href="/story">Story</Link>
          <Link href="/calendar">Calendar</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <p className="minimal-footer__copy">
          © {year} {galleryInfo.name}
        </p>
      </div>
    </footer>
  )
}
