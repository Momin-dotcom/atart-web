import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getSpaceInstallationById, getSpaceInstallations } from '@/lib/catalog'
import { spaceInstallations } from '@/lib/spaces-data'
import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { MinimalFooter } from '@/src/components/minimal-footer'
import { Arrow, ArrowLeft } from '@/components/arrow'

type SpaceDetailPageProps = {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return spaceInstallations.map((item) => ({ id: item.id }))
}

export async function generateMetadata({
  params,
}: SpaceDetailPageProps): Promise<Metadata> {
  const { id } = await params
  const space = await getSpaceInstallationById(id)

  if (!space) {
    return { title: 'Space not found' }
  }

  return {
    title: `${space.title} · Homes & Offices`,
    description: `${space.artworkTitle} by ${space.artist} installed in ${space.room}, ${space.title} (${space.location}).`,
  }
}

export default async function SpaceDetailPage({ params }: SpaceDetailPageProps) {
  const { id } = await params
  const space = await getSpaceInstallationById(id)

  if (!space) notFound()

  const allSpaces = await getSpaceInstallations()
  const otherSpaces = allSpaces.filter((item) => item.id !== space.id).slice(0, 2)
  const photos =
    space.gallery && space.gallery.length > 0
      ? space.gallery
      : [{ src: space.photo, caption: space.caption }]

  const [leadPhoto, ...restPhotos] = photos

  return (
    <>
      <ScrollEngine />
      <SiteHeader />

      <main id="main" className="subpage">
        <article className="space-detail">
          <div className="space-detail__inner">
            <Link href="/spaces" className="work-page__back">
              <ArrowLeft /> All Homes &amp; Offices
            </Link>

            <header className="space-detail__head">
              <div>
                <p className="selected-works__eyebrow">
                  {space.spaceType} · {space.location}
                </p>
                <h1 className="space-detail__title">{space.title}</h1>
                <p className="space-detail__room">{space.room}</p>
              </div>

              <dl className="space-detail__specs">
                <div>
                  <dt>Artwork</dt>
                  <dd>{space.artworkTitle}</dd>
                </div>
                <div>
                  <dt>Artist</dt>
                  <dd>{space.artist}</dd>
                </div>
                <div>
                  <dt>Scale &amp; Frame</dt>
                  <dd>{space.dimensions}</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>{space.location}</dd>
                </div>
              </dl>
            </header>

            <p className="space-detail__story">{space.story || space.caption}</p>

            <section
              className="space-detail__gallery"
              aria-label={`Photographs of ${space.title}`}
            >
              <figure className="space-detail__lead">
                <div className="space-card__mat">
                  <img
                    src={leadPhoto.src}
                    alt={`${space.title} — ${leadPhoto.caption}`}
                    className="space-card__img"
                  />
                </div>
                <figcaption className="space-detail__caption">
                  <span>01 / {String(photos.length).padStart(2, '0')}</span>
                  <span>{leadPhoto.caption}</span>
                </figcaption>
              </figure>

              {restPhotos.length > 0 && (
                <div className="space-detail__grid">
                  {restPhotos.map((photo, index) => (
                    <figure
                      className="space-detail__item"
                      key={`${photo.src}-${index}`}
                    >
                      <div className="space-card__mat">
                        <img
                          src={photo.src}
                          alt={`${space.title} — ${photo.caption}`}
                          className="space-card__img"
                          loading="lazy"
                        />
                      </div>
                      <figcaption className="space-detail__caption">
                        <span>
                          {String(index + 2).padStart(2, '0')} /{' '}
                          {String(photos.length).padStart(2, '0')}
                        </span>
                        <span>{photo.caption}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </section>

            <div className="spaces-cta">
              <div>
                <p className="selected-works__eyebrow">SIMILAR PLACEMENT</p>
                <h2 className="spaces-cta__title">
                  Commission or place a work for your space.
                </h2>
                <p className="spaces-cta__copy">
                  Share your wall measurements and room lighting. We advise on
                  scale, framing, and crated installation.
                </p>
              </div>
              <div className="artwork-modal__actions">
                <Link
                  href={`/contact?piece=${encodeURIComponent(
                    `Similar placement to ${space.artworkTitle} (${space.title})`,
                  )}`}
                  className="contact-form__submit"
                >
                  Inquire for Your Space <Arrow />
                </Link>
                <Link href="/works" className="studio-gate__secondary">
                  Browse Works <Arrow />
                </Link>
              </div>
            </div>

            {otherSpaces.length > 0 && (
              <section
                className="space-detail__more"
                aria-labelledby="more-spaces-heading"
              >
                <div className="space-detail__more-head">
                  <h2 id="more-spaces-heading">More Installed Spaces</h2>
                  <Link href="/spaces">View all</Link>
                </div>

                <div className="spaces-grid">
                  {otherSpaces.map((item) => (
                    <figure className="space-card" key={item.id}>
                      <Link
                        href={`/spaces/${item.id}`}
                        className="space-card__trigger"
                      >
                        <div className="space-card__mat">
                          <img
                            src={item.photo}
                            alt={`${item.artworkTitle} at ${item.title}`}
                            className="space-card__img"
                            loading="lazy"
                          />
                        </div>
                        <figcaption className="space-card__meta">
                          <div className="space-card__top">
                            <span>
                              {item.spaceType} · {item.location}
                            </span>
                            <span>{item.room}</span>
                          </div>
                          <h3 className="space-card__title">{item.title}</h3>
                          <p className="space-card__details">
                            {item.artworkTitle} by {item.artist}
                          </p>
                        </figcaption>
                      </Link>
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
      </main>

      <MinimalFooter />
    </>
  )
}
