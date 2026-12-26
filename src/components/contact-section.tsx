'use client'

import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'next/navigation'
import { galleryInfo } from '@/lib/gallery-data'
import { Arrow } from '@/components/arrow'

export function ContactSection() {
  const searchParams = useSearchParams()
  const piece = searchParams.get('piece')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState(
    piece ? `I would like to inquire about "${piece}".` : '',
  )
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and a brief note about your visit or piece of interest.')
      setSubmitted(false)
      return
    }

    setError('')
    setSubmitted(true)
  }

  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-section__inner">
        <div className="contact-section__grid">
          <div className="contact-section__info">
            <p className="contact-section__eyebrow">VISIT &amp; INQUIRIES</p>
            <h2 className="contact-section__title" id="contact-heading">
              Plan a private viewing.
            </h2>

            <dl className="contact-section__details">
              <div>
                <dt>Address</dt>
                <dd>
                  <a
                    href={galleryInfo.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {galleryInfo.address}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>Daily, {galleryInfo.hours} (Free entry)</dd>
              </div>
              <div>
                <dt>Telephone</dt>
                <dd>
                  <a href={galleryInfo.phoneHref}>{galleryInfo.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>
                  <a
                    href={galleryInfo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @{galleryInfo.instagram}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Private viewing inquiry"
          >
            <div className="contact-form__row">
              <div className="contact-form__field">
                <label htmlFor="inquiry-name">Name</label>
                <input
                  id="inquiry-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  autoComplete="name"
                  aria-invalid={error && !name.trim() ? 'true' : undefined}
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="inquiry-email">Email or Phone</label>
                <input
                  id="inquiry-email"
                  name="contact"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Optional"
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="contact-form__field">
              <label htmlFor="inquiry-message">Piece or Viewing Note</label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value)
                  if (error && e.target.value.trim()) setError('')
                }}
                placeholder="Let us know which work you would like to view or when you plan to visit."
                aria-invalid={error && !message.trim() ? 'true' : undefined}
              />
            </div>

            {error && (
              <p className="contact-form__error" role="alert">
                {error}
              </p>
            )}

            {submitted && (
              <p className="contact-form__status" role="status">
                Thank you, {name.trim()}. Your viewing note is ready—you may also
                call us directly on{' '}
                <a href={galleryInfo.phoneHref}>{galleryInfo.phone}</a> to confirm
                an appointment.
              </p>
            )}

            <div className="contact-form__actions">
              <button type="submit" className="contact-form__submit">
                Request Private Viewing <Arrow />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
