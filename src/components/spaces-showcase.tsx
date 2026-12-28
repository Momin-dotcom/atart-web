'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  spaceFilterOptions,
  type SpaceFilter,
  type SpaceInstallation,
} from '@/lib/spaces-data'
import { Arrow } from '@/components/arrow'

type SpacesShowcaseProps = {
  installations: SpaceInstallation[]
}

export function SpacesShowcase({ installations }: SpacesShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<SpaceFilter>('All')

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return installations
    const wanted = activeFilter === 'Residences' ? 'Residence' : 'Office'
    return installations.filter((item) => item.spaceType === wanted)
  }, [activeFilter, installations])

  return (
    <section
      className="spaces-section"
      id="spaces"
      aria-labelledby="spaces-heading"
    >
      <div className="spaces-section__inner">
        <header className="selected-works__head">
          <div>
            <p className="selected-works__eyebrow">
              INSTALLED WORKS — HOMES &amp; OFFICES
            </p>
            <h1 className="spaces-section__title" id="spaces-heading">
              Living with the work.
            </h1>
          </div>

          <div
            className="selected-works__filters"
            role="group"
            aria-label="Filter installed spaces"
          >
            {spaceFilterOptions.map((option) => (
              <button
                key={option}
                type="button"
                className="selected-works__filter"
                aria-pressed={activeFilter === option}
                onClick={() => setActiveFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </header>

        <div className="spaces-grid">
          {filtered.map((item) => {
            const photoCount = Math.max(1, item.gallery?.length ?? 1)
            return (
              <figure className="space-card" key={item.id}>
                <Link
                  href={`/spaces/${item.id}`}
                  className="space-card__trigger"
                  aria-label={`View ${item.title} — ${photoCount} photographs`}
                >
                  <div className="space-card__mat">
                    <img
                      src={item.photo}
                      alt={`${item.artworkTitle} by ${item.artist} installed at ${item.title}`}
                      className="space-card__img"
                      loading="lazy"
                    />
                  </div>

                  <figcaption className="space-card__meta">
                    <div className="space-card__top">
                      <span className="space-card__tag">
                        {item.spaceType} · {item.location}
                      </span>
                      <span className="space-card__room">{item.room}</span>
                    </div>
                    <h2 className="space-card__title">{item.title}</h2>
                    <p className="space-card__details">
                      {item.artworkTitle} by {item.artist} · {item.dimensions}
                    </p>
                    <span className="space-card__more">
                      {String(photoCount).padStart(2, '0')} Photographs{' '}
                      <Arrow />
                    </span>
                  </figcaption>
                </Link>
              </figure>
            )
          })}
        </div>

        <div className="spaces-cta">
          <div>
            <p className="selected-works__eyebrow">BESPOKE PLACEMENT</p>
            <h2 className="spaces-cta__title">
              Curating for a residence or workspace?
            </h2>
            <p className="spaces-cta__copy">
              Share your wall dimensions and room light. We help match existing
              works or commission pieces sized for your space.
            </p>
          </div>
          <Link
            href="/contact?piece=Space%20Placement%20Consultation"
            className="contact-form__submit"
          >
            Commission for Your Space <Arrow />
          </Link>
        </div>
      </div>
    </section>
  )
}
