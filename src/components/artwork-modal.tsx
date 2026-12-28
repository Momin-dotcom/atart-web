'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import {
  deliveryOptions,
  formatPkr,
  framingOptions,
  type Artwork,
} from '@/lib/gallery-data'
import { useAcquisition } from '@/src/components/acquisition-provider'
import { Arrow } from '@/components/arrow'

type ArtworkModalProps = {
  artwork: Artwork | null
  onClose: () => void
}

function ArtworkModalContent({
  artwork,
  onClose,
  titleId,
}: {
  artwork: Artwork
  onClose: () => void
  titleId: string
}) {
  const { addItem, hasItem, openTray } = useAcquisition()
  const [framingId, setFramingId] = useState(framingOptions[0].id)
  const [deliveryId, setDeliveryId] = useState(deliveryOptions[0].id)

  const selectedFraming =
    framingOptions.find((f) => f.id === framingId) ?? framingOptions[0]
  const selectedDelivery =
    deliveryOptions.find((d) => d.id === deliveryId) ?? deliveryOptions[0]
  const totalPkr =
    artwork.pricePkr + selectedFraming.addPkr + selectedDelivery.addPkr
  const alreadyInTray = hasItem(artwork.slug)
  const isAvailable = artwork.availability === 'Available'

  const handleAcquire = () => {
    onClose()
    addItem(artwork, selectedFraming, selectedDelivery)
  }

  return (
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
            <dt>Availability</dt>
            <dd>{artwork.availability}</dd>
          </div>
          {isAvailable && (
            <div>
              <dt>Work Price</dt>
              <dd className="artwork-modal__num">
                {formatPkr(artwork.pricePkr)}
              </dd>
            </div>
          )}
        </dl>

        <p className="artwork-modal__note">{artwork.artistNote}</p>

        {isAvailable && (
          <div className="artwork-modal__acquire">
            <div className="contact-form__field">
              <label htmlFor="modal-framing">Framing</label>
              <select
                id="modal-framing"
                value={framingId}
                onChange={(e) =>
                  setFramingId(e.target.value as (typeof framingOptions)[number]['id'])
                }
              >
                {framingOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                    {option.addPkr > 0
                      ? ` (+${formatPkr(option.addPkr)})`
                      : ' (Included)'}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-form__field">
              <label htmlFor="modal-delivery">Delivery</label>
              <select
                id="modal-delivery"
                value={deliveryId}
                onChange={(e) =>
                  setDeliveryId(
                    e.target.value as (typeof deliveryOptions)[number]['id'],
                  )
                }
              >
                {deliveryOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                    {option.addPkr > 0
                      ? ` (+${formatPkr(option.addPkr)})`
                      : ' (Free)'}
                  </option>
                ))}
              </select>
            </div>

            <div className="artwork-modal__total">
              <span>Total</span>
              <strong>{formatPkr(totalPkr)}</strong>
            </div>
          </div>
        )}

        <div className="artwork-modal__actions">
          {isAvailable ? (
            alreadyInTray ? (
              <button
                type="button"
                className="artwork-modal__inquire"
                onClick={() => {
                  onClose()
                  openTray()
                }}
              >
                View in Acquisition Tray <Arrow />
              </button>
            ) : (
              <button
                type="button"
                className="artwork-modal__inquire"
                onClick={handleAcquire}
              >
                Add to Acquisition Tray <Arrow />
              </button>
            )
          ) : null}

          <Link
            href={`/contact?piece=${encodeURIComponent(artwork.title)}`}
            className={
              isAvailable
                ? 'artwork-modal__secondary'
                : 'artwork-modal__inquire'
            }
            onClick={onClose}
          >
            {isAvailable ? 'Book Private Viewing' : 'Inquire About Similar Work'}{' '}
            <Arrow />
          </Link>
        </div>
      </div>
    </div>
  )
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
          'a[href], button:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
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

        <ArtworkModalContent
          key={artwork.slug}
          artwork={artwork}
          onClose={onClose}
          titleId={titleId}
        />
      </div>
    </div>
  )
}
