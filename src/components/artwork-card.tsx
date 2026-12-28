import { formatPkr, type Artwork } from '@/lib/gallery-data'

type ArtworkCardProps = {
  artwork: Artwork
  onSelect: (artwork: Artwork) => void
}

export function ArtworkCard({ artwork, onSelect }: ArtworkCardProps) {
  return (
    <figure className="artwork-card">
      <button
        type="button"
        className="artwork-card__trigger"
        onClick={() => onSelect(artwork)}
        aria-label={`Inspect ${artwork.title} by ${artwork.artist}`}
      >
        <div className="artwork-card__mat">
          <img
            src={artwork.image}
            alt={`${artwork.title} by ${artwork.artist}`}
            className="artwork-card__img"
            loading="lazy"
          />
        </div>

        <figcaption className="artwork-card__meta">
          <div className="artwork-card__title-row">
            <h3 className="artwork-card__title">{artwork.title}</h3>
            {artwork.onView && (
              <span
                className="artwork-card__dot"
                title="Currently on view"
                aria-label="Currently on view"
              />
            )}
          </div>
          <p className="artwork-card__details">
            {artwork.artist} · {artwork.medium} · {artwork.size}
          </p>
          <p
            className="artwork-card__price"
            data-status={artwork.availability}
          >
            {artwork.availability === 'Available'
              ? formatPkr(artwork.pricePkr)
              : artwork.availability}
          </p>
        </figcaption>
      </button>
    </figure>
  )
}
