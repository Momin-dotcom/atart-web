'use client'

import { useMemo, useState } from 'react'
import {
  artworks,
  selectedCategoryOptions,
  type Artwork,
  type SelectedCategoryFilter,
} from '@/lib/gallery-data'
import { ArtworkCard } from '@/src/components/artwork-card'
import { ArtworkModal } from '@/src/components/artwork-modal'

export function SelectedWorks() {
  const [activeCategory, setActiveCategory] =
    useState<SelectedCategoryFilter>('All')
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null)

  const filteredWorks = useMemo(() => {
    if (activeCategory === 'All') return artworks
    return artworks.filter((artwork) => artwork.category === activeCategory)
  }, [activeCategory])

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
