'use client'

import { useEffect, useId, useRef } from 'react'
import type { Artwork } from '@/lib/gallery-data'
import { Arrow } from '@/components/arrow'

type ArtworkModalProps = {
  artwork: Artwork | null
  onClose: () => void
}

export function ArtworkModal({ artwork, onClose }: ArtworkModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const titleId = useId()

  useEffect(() => {
    if (!artwork) return

    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 20)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return
      const dialog = dialogRef.current
      if (!dialog) return

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null)

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [artwork, onClose])

  if (!artwork) return null

  const handleInquireClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    onClose()

    window.setTimeout(() => {
      const target =
        document.getElementById('contact') ?? document.getElementById('visit')
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 40)
  }

  return (
    <div
      className="artwork-modal__backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="artwork-modal"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="artwork-modal__bar">
          <p className="artwork-modal__eyebrow">
            {artwork.category}
            {artwork.onView && (
              <span className="artwork-modal__on-view">
                <span className="artwork-card__dot" aria-hidden="true" />
                On view
              </span>
            )}
          </p>

          <button
            type="button"
            className="artwork-modal__close"
            onClick={onClose}
            ref={closeRef}
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="artwork-modal__body">
          <div className="artwork-modal__mat">
            <img
              src={artwork.image}
              alt={`${artwork.title} by ${artwork.artist}`}
              className="artwork-modal__img"
            />
          </div>

          <div className="artwork-modal__info">
            <h2 className="artwork-modal__title" id={titleId}>
              {artwork.title}
            </h2>
            <p className="artwork-modal__artist">
              {artwork.artist}, {artwork.year}
            </p>

            <dl className="artwork-modal__specs">
              <div>
                <dt>Medium</dt>
                <dd>{artwork.medium}</dd>
              </div>
              <div>
                <dt>Dimensions</dt>
                <dd>{artwork.size}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{artwork.category}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{artwork.onView ? 'Currently on view' : 'In archive'}</dd>
              </div>
            </dl>

            <p className="artwork-modal__note">{artwork.artistNote}</p>

            <a
              href="#contact"
              className="artwork-modal__inquire"
              onClick={handleInquireClick}
            >
              Inquire About This Piece <Arrow />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
