import { artworks, exhibitions, type Artwork } from '@/lib/gallery-data'
import { founderStoryData, type FounderStoryData } from '@/lib/founder-data'
import { spaceInstallations, type SpaceInstallation } from '@/lib/spaces-data'

const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const sanityApiVersion = '2024-01-01'

export function isSanityConfigured(): boolean {
  return Boolean(sanityProjectId && sanityProjectId.trim().length > 0)
}

async function fetchSanityQuery<T>(groq: string): Promise<T | null> {
  if (!isSanityConfigured()) return null

  try {
    const url = `https://${sanityProjectId}.api.sanity.io/v${sanityApiVersion}/data/query/${sanityDataset}?query=${encodeURIComponent(
      groq,
    )}`
    const response = await fetch(url, { next: { revalidate: 60 } })
    if (!response.ok) return null
    const json = (await response.json()) as { result?: T }
    return json.result ?? null
  } catch {
    return null
  }
}

export async function getCatalogArtworks(): Promise<Artwork[]> {
  const remote = await fetchSanityQuery<Artwork[]>(
    `*[_type == "artwork"] | order(_createdAt desc) {
      "slug": slug.current,
      title,
      artist,
      medium,
      "mediumGroup": coalesce(mediumGroup, "Painting"),
      "collection": coalesce(collection, "New Voices"),
      category,
      year,
      "image": image.asset->url,
      "thumb": coalesce(image.asset->url, ""),
      size,
      pricePkr,
      availability,
      onView,
      artistNote
    }`,
  )

  if (remote && remote.length > 0) return remote
  return artworks
}

export async function getFounderStory(): Promise<FounderStoryData> {
  const remote = await fetchSanityQuery<FounderStoryData>(
    `*[_type == "founderStory"][0] {
      founderName,
      role,
      location,
      headline,
      "portrait": portrait.asset->url,
      portraitCaption,
      openingLetter,
      chapters[] {
        index,
        label,
        heading,
        paragraphs,
        pullQuote,
        "photo": photo.asset->url,
        photoCaption
      },
      milestones[] {
        year,
        title,
        note
      }
    }`,
  )

  if (remote && remote.headline) return remote
  return founderStoryData
}

export async function getSpaceInstallations(): Promise<SpaceInstallation[]> {
  const remote = await fetchSanityQuery<SpaceInstallation[]>(
    `*[_type == "spaceInstallation"] | order(_createdAt desc) {
      "id": coalesce(slug.current, _id),
      title,
      spaceType,
      room,
      location,
      artworkTitle,
      artist,
      dimensions,
      "photo": photo.asset->url,
      caption,
      "story": coalesce(story, caption),
      "gallery": coalesce(gallery[] {
        "src": image.asset->url,
        caption
      }, []),
      artworkSlug
    }`,
  )

  if (remote && remote.length > 0) return remote
  return spaceInstallations
}

export async function getSpaceInstallationById(
  id: string,
): Promise<SpaceInstallation | undefined> {
  const all = await getSpaceInstallations()
  return all.find((item) => item.id === id)
}

export async function getExhibitions() {
  const remote = await fetchSanityQuery<typeof exhibitions>(
    `*[_type == "exhibition"] | order(_createdAt desc) {
      title,
      date,
      curator,
      description,
      status
    }`,
  )

  if (remote && remote.length > 0) return remote
  return exhibitions
}
