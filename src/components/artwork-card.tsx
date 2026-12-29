import type { Artwork } from '@/lib/gallery-data'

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
        aria-label={`Inspect ${artwork.title}`}
      >
        <div className="artwork-card__mat">
          <img
            src={artwork.image}
            alt={artwork.title}
            className="artwork-card__img"
            loading="lazy"
          />
        </div>

        <figcaption className="artwork-card__meta">
          <h3 className="artwork-card__title">{artwork.title}</h3>
        </figcaption>
      </button>
    </figure>
  )
}
