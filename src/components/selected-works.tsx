'use client'

import { useMemo, useState } from 'react'
import {
  artworks as defaultArtworks,
  selectedCategoryOptions,
  type Artwork,
  type SelectedCategoryFilter,
} from '@/lib/gallery-data'
import { ArtworkCard } from '@/src/components/artwork-card'
import { ArtworkModal } from '@/src/components/artwork-modal'
import { useAcquisition } from '@/src/components/acquisition-provider'

type SelectedWorksProps = {
  items?: Artwork[]
}

export function SelectedWorks({ items = defaultArtworks }: SelectedWorksProps) {
  const { items: trayItems, openTray } = useAcquisition()
  const [activeCategory, setActiveCategory] =
    useState<SelectedCategoryFilter>('All')
  const [availableOnly, setAvailableOnly] = useState(false)
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null)

  const filteredWorks = useMemo(() => {
    return items.filter((artwork) => {
      const matchesCategory =
        activeCategory === 'All' || artwork.category === activeCategory
      const matchesAvailability =
        !availableOnly || artwork.availability === 'Available'
      return matchesCategory && matchesAvailability
    })
  }, [items, activeCategory, availableOnly])

  return (
    <section
      className="selected-works"
      id="works"
      aria-labelledby="selected-works-heading"
    >
      <div className="selected-works__inner">
        <header className="selected-works__head">
          <h2 className="selected-works__eyebrow" id="selected-works-heading">
            SELECTED WORKS — FAISALABAD
          </h2>

          <div className="selected-works__controls">
            <div
              className="selected-works__filters"
              role="group"
              aria-label="Filter works by category"
            >
              {selectedCategoryOptions.map((category) => (
                <button
                  key={category}
                  type="button"
                  className="selected-works__filter"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="selected-works__actions">
              <button
                type="button"
                className="selected-works__toggle"
                aria-pressed={availableOnly}
                onClick={() => setAvailableOnly((prev) => !prev)}
              >
                <span className="selected-works__toggle-dot" aria-hidden="true" />
                Available only
              </button>

              <button
                type="button"
                className="selected-works__tray-btn"
                onClick={openTray}
              >
                Tray ({String(trayItems.length).padStart(2, '0')})
              </button>
            </div>
          </div>
        </header>

        <div className="selected-works__grid">
          {filteredWorks.map((artwork) => (
            <ArtworkCard
              key={artwork.slug}
              artwork={artwork}
              onSelect={setSelectedArtwork}
            />
          ))}
        </div>
      </div>

      <ArtworkModal
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
      />
    </section>
  )
}
