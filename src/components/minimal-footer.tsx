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
          <a href="#works">Works</a>
          <a href="#story">Story</a>
          <a href="#calendar">Calendar</a>
          <a href="#contact">Contact</a>
        </nav>

        <p className="minimal-footer__copy">
          © {year} {galleryInfo.name}
        </p>
      </div>
    </footer>
  )
}
