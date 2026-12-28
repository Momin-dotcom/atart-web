import Link from 'next/link'
import type { FounderStoryData } from '@/lib/founder-data'
import { Arrow } from '@/components/arrow'

type FounderStoryProps = {
  data: FounderStoryData
}

export function FounderStory({ data }: FounderStoryProps) {
  return (
    <div className="founder">
      <section
        className="founder-hero"
        id="story"
        aria-labelledby="founder-heading"
      >
        <div className="founder__inner">
          <div className="founder-hero__grid">
            <div className="founder-hero__sticky">
              <p className="founder__eyebrow">
                FOUNDER’S STORY — BEHIND THE WORK
              </p>
              <h1 className="founder-hero__title" id="founder-heading">
                {data.headline}
              </h1>
              <div className="founder-hero__byline">
                <strong>{data.founderName}</strong>
                <span>
                  {data.role} · {data.location}
                </span>
              </div>
            </div>

            <div className="founder-hero__content">
              <figure className="founder-hero__figure">
                <div className="founder-hero__mat">
                  <img
                    src={data.portrait}
                    alt={data.portraitCaption}
                    className="founder-hero__img"
                  />
                </div>
                <figcaption className="founder-hero__caption">
                  {data.portraitCaption}
                </figcaption>
              </figure>

              <div className="founder-hero__letter">
                {data.openingLetter.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {data.chapters.map((chapter, index) => (
        <section
          key={chapter.index}
          className={`founder-chapter${
            index % 2 === 0 ? ' founder-chapter--alt' : ''
          }`}
          aria-labelledby={`chapter-${chapter.index}`}
        >
          <div className="founder__inner">
            <div className="founder-chapter__grid">
              <div className="founder-chapter__meta">
                <span className="founder-chapter__num">{chapter.index}</span>
                <p className="founder__eyebrow">{chapter.label}</p>
              </div>

              <div className="founder-chapter__body">
                <h2
                  className="founder-chapter__title"
                  id={`chapter-${chapter.index}`}
                >
                  {chapter.heading}
                </h2>

                {chapter.paragraphs.map((paragraph, pIndex) => (
                  <p className="founder-chapter__copy" key={pIndex}>
                    {paragraph}
                  </p>
                ))}

                {chapter.pullQuote && (
                  <blockquote className="founder-chapter__quote">
                    {chapter.pullQuote}
                  </blockquote>
                )}

                {chapter.photo && (
                  <figure className="founder-chapter__figure">
                    <div className="founder-hero__mat">
                      <img
                        src={chapter.photo}
                        alt={chapter.photoCaption || chapter.heading}
                        className="founder-hero__img"
                        loading="lazy"
                      />
                    </div>
                    {chapter.photoCaption && (
                      <figcaption className="founder-hero__caption">
                        {chapter.photoCaption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section
        className="founder-timeline"
        aria-labelledby="founder-timeline-heading"
      >
        <div className="founder__inner">
          <header className="founder-timeline__head">
            <p className="founder__eyebrow">MILESTONES</p>
            <h2
              className="founder-timeline__title"
              id="founder-timeline-heading"
            >
              Years in the making.
            </h2>
          </header>

          <ol className="founder-timeline__list">
            {data.milestones.map((item) => (
              <li className="founder-timeline__row" key={item.year}>
                <span className="founder-timeline__year">{item.year}</span>
                <h3 className="founder-timeline__item-title">{item.title}</h3>
                <p className="founder-timeline__note">{item.note}</p>
              </li>
            ))}
          </ol>

          <div className="founder-timeline__cta">
            <Link href="/works" className="contact-form__submit">
              Explore the Collection <Arrow />
            </Link>
            <Link href="/spaces" className="studio-gate__secondary">
              See Works in Homes &amp; Offices <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
