import { galleryInfo } from '@/lib/gallery-data'

export function StorySection() {
  return (
    <section
      className="story-section"
      id="story"
      aria-labelledby="story-heading"
    >
      <div className="story-section__inner">
        <div className="story-section__grid">
          <div className="story-section__sticky">
            <p className="story-section__eyebrow">
              CURATORIAL STATEMENT — FAISALABAD ROOTS
            </p>
            <h2 className="story-section__title" id="story-heading">
              A gallery shaped around the work.
            </h2>
          </div>

          <div className="story-section__content">
            <p className="story-section__copy">
              AT Art Gallery is an independent contemporary space on the ground
              floor of 19-Z Commercial Market in Madina Town, Faisalabad. Its
              programme moves deliberately between painting, contemporary
              miniature, calligraphy, and archival photography—giving equal room
              to established voices and emerging studios across Punjab.
            </p>
            <p className="story-section__copy">
              Built like a quiet reading room rather than a retail floor, the
              gallery keeps its doors open daily from 12 PM to 8 PM with free
              entry. Works are hung with space to breathe, inviting visitors to
              stand in front of each surface unhurried.
            </p>

            <figure className="story-section__figure">
              <div className="story-section__mat">
                <img
                  src="/artwork/gallery-interior.jpg"
                  alt="Archival view of AT Art Gallery interior in Madina Town, Faisalabad"
                  className="story-section__img"
                  loading="lazy"
                />
              </div>
              <figcaption className="story-section__caption">
                <span>19-Z Commercial Market, Madina Town</span>
                <span>Open daily · {galleryInfo.hours}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
