'use client'

import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { formatPkr, galleryInfo } from '@/lib/gallery-data'
import { useAcquisition } from '@/src/components/acquisition-provider'
import { Arrow } from '@/components/arrow'

type PaymentMethod = 'Bank Transfer' | 'Cash on Delivery — Faisalabad' | 'WhatsApp Confirmation'

type ConfirmedOrder = {
  reference: string
  whatsappUrl: string
  paymentMethod: PaymentMethod
  totalPkr: number
  count: number
}

export function AcquisitionTray() {
  const { items, subtotalPkr, isOpen, closeTray, removeItem, clearTray } =
    useAcquisition()
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const titleId = useId()

  const [buyerName, setBuyerName] = useState('')
  const [phone, setPhone] = useState('')
  const [cityAddress, setCityAddress] = useState('')
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('Bank Transfer')
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null)

  useEffect(() => {
    if (!isOpen) return

    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 20)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeTray()
        return
      }
      if (event.key !== 'Tab') return
      const dialog = dialogRef.current
      if (!dialog) return

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
  }, [isOpen, closeTray])

  if (!isOpen) return null

  const handleClose = () => {
    setError('')
    closeTray()
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (items.length === 0) return

    if (!buyerName.trim() || !phone.trim() || !cityAddress.trim()) {
      setError('Please enter your name, phone/WhatsApp number, and delivery city or address.')
      return
    }

    const reference = `AT-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000),
    )}`

    const lines = [
      `Hello AT Art Gallery — Acquisition Request (${reference})`,
      '',
      ...items.map(
        (item, idx) =>
          `${idx + 1}. ${item.title} by ${item.artist} (${item.size})\n   Framing: ${item.framing.label}\n   Delivery: ${item.delivery.label}\n   Subtotal: ${formatPkr(item.totalPkr)}`,
      ),
      '',
      `Total: ${formatPkr(subtotalPkr)}`,
      `Payment Preference: ${paymentMethod}`,
      `Collector: ${buyerName.trim()}`,
      `Phone: ${phone.trim()}`,
      `City / Address: ${cityAddress.trim()}`,
    ]

    const whatsappUrl = `https://wa.me/923004442717?text=${encodeURIComponent(
      lines.join('\n'),
    )}`

    setError('')
    setConfirmed({
      reference,
      whatsappUrl,
      paymentMethod,
      totalPkr: subtotalPkr,
      count: items.length,
    })
    clearTray()
  }

  return (
    <div
      className="tray-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose()
      }}
    >
      <aside
        className="tray-drawer"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="tray-drawer__bar">
          <h2 className="tray-drawer__title" id={titleId}>
            ACQUISITION TRAY ({String(items.length).padStart(2, '0')})
          </h2>
          <button
            type="button"
            className="artwork-modal__close"
            onClick={handleClose}
            ref={closeRef}
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="tray-drawer__body">
          {confirmed ? (
            <div className="tray-confirmed">
              <p className="tray-confirmed__eyebrow">REQUEST PREPARED</p>
              <h3 className="tray-confirmed__ref">{confirmed.reference}</h3>
              <p className="tray-confirmed__copy">
                Your acquisition request for {confirmed.count}{' '}
                {confirmed.count === 1 ? 'work' : 'works'} (
                {formatPkr(confirmed.totalPkr)} · {confirmed.paymentMethod}) is
                ready. Send it on WhatsApp so the gallery can reserve the work
                and confirm delivery or bank transfer details.
              </p>

              <div className="tray-confirmed__actions">
                <a
                  href={confirmed.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-form__submit"
                >
                  Confirm on WhatsApp <Arrow />
                </a>
                <a href={galleryInfo.phoneHref} className="tray-confirmed__call">
                  Or call {galleryInfo.phone}
                </a>
              </div>

              <button
                type="button"
                className="tray-confirmed__reset"
                onClick={() => {
                  setConfirmed(null)
                  handleClose()
                }}
              >
                Return to gallery
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="tray-empty">
              <p>Your acquisition tray is empty.</p>
              <p className="tray-empty__sub">
                Select any available work to choose framing and delivery
                options.
              </p>
            </div>
          ) : (
            <>
              <ul className="tray-list">
                {items.map((item) => (
                  <li className="tray-item" key={item.slug}>
                    <div className="tray-item__thumb">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <div className="tray-item__info">
                      <div className="tray-item__top">
                        <h3>{item.title}</h3>
                        <button
                          type="button"
                          className="tray-item__remove"
                          onClick={() => removeItem(item.slug)}
                        >
                          Remove
                        </button>
                      </div>
                      <p className="tray-item__artist">
                        {item.artist} · {item.size}
                      </p>
                      <p className="tray-item__opts">
                        {item.framing.label}
                        <br />
                        {item.delivery.label}
                      </p>
                      <p className="tray-item__price">
                        {formatPkr(item.totalPkr)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="tray-summary">
                <span>Estimated Total</span>
                <strong>{formatPkr(subtotalPkr)}</strong>
              </div>

              <form
                className="tray-form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Complete acquisition request"
              >
                <div className="contact-form__field">
                  <label htmlFor="tray-name">Full Name</label>
                  <input
                    id="tray-name"
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={error && !buyerName.trim() ? 'true' : undefined}
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="tray-phone">Phone / WhatsApp</label>
                  <input
                    id="tray-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300 0000000"
                    autoComplete="tel"
                    aria-invalid={error && !phone.trim() ? 'true' : undefined}
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="tray-address">City &amp; Delivery Address</label>
                  <input
                    id="tray-address"
                    type="text"
                    value={cityAddress}
                    onChange={(e) => setCityAddress(e.target.value)}
                    placeholder="e.g. Madina Town, Faisalabad"
                    aria-invalid={error && !cityAddress.trim() ? 'true' : undefined}
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="tray-payment">Payment Preference</label>
                  <select
                    id="tray-payment"
                    value={paymentMethod}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value as PaymentMethod)
                    }
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash on Delivery — Faisalabad">
                      Cash on Delivery — Faisalabad
                    </option>
                    <option value="WhatsApp Confirmation">
                      Confirm Details on WhatsApp
                    </option>
                  </select>
                </div>

                {error && (
                  <p className="contact-form__error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="contact-form__submit tray-form__submit">
                  Prepare Acquisition Request <Arrow />
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  )
}
