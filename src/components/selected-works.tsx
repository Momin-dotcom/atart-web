'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ShoppingCart, SlidersHorizontal, X } from 'lucide-react'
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
  const [draftCategory, setDraftCategory] =
    useState<SelectedCategoryFilter>('All')
  const [draftAvailableOnly, setDraftAvailableOnly] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null)
  const closeFilterRef = useRef<HTMLButtonElement | null>(null)
  const filterTitleId = useId()

  const hasActiveFilters = activeCategory !== 'All' || availableOnly
  const hasDraftFilters = draftCategory !== 'All' || draftAvailableOnly

  const openFilters = () => {
    setDraftCategory(activeCategory)
    setDraftAvailableOnly(availableOnly)
    setFiltersOpen(true)
  }

  const applyFilters = () => {
    setActiveCategory(draftCategory)
    setAvailableOnly(draftAvailableOnly)
    setFiltersOpen(false)
  }

  useEffect(() => {
    if (!filtersOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(
      () => closeFilterRef.current?.focus(),
      20,
    )

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setFiltersOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [filtersOpen])

  const filteredWorks = useMemo(() => {
    return items.filter((artwork) => {
      const matchesCategory =
        activeCategory === 'All' || artwork.category === activeCategory
      const matchesAvailability =
        !availableOnly || artwork.availability === 'Available'
      return matchesCategory && matchesAvailability
    })
  }, [items, activeCategory, availableOnly])

  const draftMatchCount = useMemo(() => {
    return items.filter((artwork) => {
      const matchesCategory =
        draftCategory === 'All' || artwork.category === draftCategory
      const matchesAvailability =
        !draftAvailableOnly || artwork.availability === 'Available'
      return matchesCategory && matchesAvailability
    }).length
  }, [items, draftCategory, draftAvailableOnly])

  return (
    <section
      className="selected-works"
      id="works"
      aria-label="Selected works"
    >
      <div className="selected-works__inner">
        <header className="selected-works__head selected-works__head--icons">
          <div className="selected-works__icon-group">
            <button
              type="button"
              className="selected-works__icon-btn"
              aria-expanded={filtersOpen}
              aria-haspopup="dialog"
              aria-label="Open filters"
              onClick={openFilters}
            >
              <SlidersHorizontal
                size={20}
                strokeWidth={1.65}
                aria-hidden="true"
              />
              {hasActiveFilters && (
                <span
                  className="selected-works__filter-dot"
                  aria-hidden="true"
                />
              )}
            </button>

            <button
              type="button"
              className="selected-works__icon-btn"
              onClick={openTray}
              aria-label={`Open cart, ${trayItems.length} ${
                trayItems.length === 1 ? 'item' : 'items'
              }`}
            >
              <ShoppingCart size={20} strokeWidth={1.65} aria-hidden="true" />
              {trayItems.length > 0 && (
                <span
                  className="selected-works__tray-count"
                  aria-hidden="true"
                >
                  {trayItems.length}
                </span>
              )}
            </button>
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

      {filtersOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="filter-modal__backdrop"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) setFiltersOpen(false)
            }}
          >
            <div
              className="filter-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby={filterTitleId}
            >
              <div className="filter-modal__bar">
                <h2 className="filter-modal__title" id={filterTitleId}>
                  Filters
                </h2>
                <button
                  type="button"
                  className="selected-works__icon-btn"
                  aria-label="Close filters"
                  onClick={() => setFiltersOpen(false)}
                  ref={closeFilterRef}
                >
                  <X size={18} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <div className="filter-modal__body">
                <div className="filter-modal__group">
                  <p className="filter-modal__label">Categories</p>
                  <div
                    className="filter-modal__options"
                    role="group"
                    aria-label="Categories"
                  >
                    {selectedCategoryOptions.map((category) => (
                      <button
                        key={category}
                        type="button"
                        className="filter-pill"
                        aria-pressed={draftCategory === category}
                        onClick={() => setDraftCategory(category)}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="filter-modal__group">
                  <p className="filter-modal__label">Availability</p>
                  <div
                    className="filter-modal__options"
                    role="group"
                    aria-label="Availability"
                  >
                    <button
                      type="button"
                      className="filter-pill"
                      aria-pressed={!draftAvailableOnly}
                      onClick={() => setDraftAvailableOnly(false)}
                    >
                      All Works
                    </button>
                    <button
                      type="button"
                      className="filter-pill"
                      aria-pressed={draftAvailableOnly}
                      onClick={() => setDraftAvailableOnly(true)}
                    >
                      Available Only
                    </button>
                  </div>
                </div>
              </div>

              <div className="filter-modal__foot">
                <button
                  type="button"
                  className="filter-modal__reset"
                  disabled={!hasDraftFilters}
                  onClick={() => {
                    setDraftCategory('All')
                    setDraftAvailableOnly(false)
                  }}
                >
                  Clear all
                </button>

                <button
                  type="button"
                  className="filter-modal__apply"
                  onClick={applyFilters}
                >
                  Apply ({draftMatchCount})
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}

      <ArtworkModal
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
      />
    </section>
  )
}
