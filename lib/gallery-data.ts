export type SelectedCategory = 'Calligraphy' | 'Contemporary' | 'Photography'

export type ArtworkAvailability = 'Available' | 'Reserved' | 'Sold'

export type FramingOption = {
  id: 'unframed' | 'oak' | 'charcoal'
  label: string
  addPkr: number
}

export type DeliveryOption = {
  id: 'pickup' | 'crated'
  label: string
  note: string
  addPkr: number
}

export const framingOptions: FramingOption[] = [
  { id: 'unframed', label: 'Unframed (stretched / archival)', addPkr: 0 },
  { id: 'oak', label: 'Natural Oak Gallery Frame', addPkr: 14000 },
  { id: 'charcoal', label: 'Matte Charcoal Museum Frame', addPkr: 16500 },
]

export const deliveryOptions: DeliveryOption[] = [
  {
    id: 'pickup',
    label: 'Gallery Pickup — Madina Town',
    note: 'Ready within 48 hours',
    addPkr: 0,
  },
  {
    id: 'crated',
    label: 'Crated Delivery — Pakistan-wide',
    note: 'Insured wooden crate, 4–7 days',
    addPkr: 6500,
  },
]

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`
}

export type Artwork = {
  slug: string
  title: string
  artist: string
  medium: string
  mediumGroup: 'Painting' | 'Mixed Media' | 'Works on Paper'
  collection: 'City Stories' | 'Heritage Lines' | 'New Voices'
  category: SelectedCategory
  year: string
  image: string
  thumb: string
  size: string
  pricePkr: number
  availability: ArtworkAvailability
  onView: boolean
  artistNote: string
}

export const artworks: Artwork[] = [
  {
    slug: 'crimson-reverie',
    title: 'Crimson Reverie',
    artist: 'Aliyah Khan',
    medium: 'Oil on canvas',
    mediumGroup: 'Painting',
    collection: 'New Voices',
    category: 'Contemporary',
    year: '2023',
    image: '/artwork/works/crimson-reverie.jpg',
    thumb: '/artwork/works/crimson-reverie-thumb.jpg',
    size: '90 × 120 cm',
    pricePkr: 145000,
    availability: 'Available',
    onView: true,
    artistNote:
      'Built in thin glazes of madder and burnt umber over raw linen, holding the warmth of late afternoon light in a quiet room.',
  },
  {
    slug: 'golden-threads',
    title: 'Golden Threads',
    artist: 'Imran Qureshi',
    medium: 'Gouache & gold leaf',
    mediumGroup: 'Works on Paper',
    collection: 'Heritage Lines',
    category: 'Calligraphy',
    year: '2022',
    image: '/artwork/works/golden-threads.jpg',
    thumb: '/artwork/works/golden-threads-thumb.jpg',
    size: '60 × 80 cm',
    pricePkr: 185000,
    availability: 'Available',
    onView: true,
    artistNote:
      'Fine hand-burnished gold leaf intersects rhythmic calligraphic strokes on tea-washed wasli paper.',
  },
  {
    slug: 'the-weaver',
    title: 'The Weaver',
    artist: 'Sana Malik',
    medium: 'Oil on canvas',
    mediumGroup: 'Painting',
    collection: 'New Voices',
    category: 'Contemporary',
    year: '2024',
    image: '/artwork/works/the-weaver.jpg',
    thumb: '/artwork/works/the-weaver-thumb.jpg',
    size: '75 × 100 cm',
    pricePkr: 110000,
    availability: 'Available',
    onView: false,
    artistNote:
      'A study of Faisalabad’s loom districts, translating warp and weft tension into layered architectural brushwork.',
  },
  {
    slug: 'word-and-colour',
    title: 'Word & Colour',
    artist: 'Farhan Ali',
    medium: 'Acrylic & ink',
    mediumGroup: 'Mixed Media',
    collection: 'City Stories',
    category: 'Calligraphy',
    year: '2023',
    image: '/artwork/works/word-and-colour.jpg',
    thumb: '/artwork/works/word-and-colour-thumb.jpg',
    size: '100 × 100 cm',
    pricePkr: 130000,
    availability: 'Reserved',
    onView: true,
    artistNote:
      'Urdu letterforms dissolve into raw pigment washes, treating script as both structure and atmosphere.',
  },
  {
    slug: 'clock-tower-at-dusk',
    title: 'Clock Tower at Dusk',
    artist: 'Zeeshan Haider',
    medium: 'Archival pigment print',
    mediumGroup: 'Painting',
    collection: 'City Stories',
    category: 'Photography',
    year: '2021',
    image: '/artwork/works/clock-tower-at-dusk.jpg',
    thumb: '/artwork/works/clock-tower-at-dusk-thumb.jpg',
    size: '50 × 70 cm',
    pricePkr: 55000,
    availability: 'Available',
    onView: true,
    artistNote:
      'Captured at the edge of evening from the eight bazaars, as sandstone and neon settle into twilight.',
  },
  {
    slug: 'still-life-in-red',
    title: 'Still Life in Red',
    artist: 'Nadia Rehman',
    medium: 'Oil on canvas',
    mediumGroup: 'Painting',
    collection: 'Heritage Lines',
    category: 'Contemporary',
    year: '2022',
    image: '/artwork/works/still-life-in-red.jpg',
    thumb: '/artwork/works/still-life-in-red-thumb.jpg',
    size: '65 × 85 cm',
    pricePkr: 95000,
    availability: 'Sold',
    onView: true,
    artistNote:
      'Everyday terracotta vessels and folded cloth arranged against an ochre wall, painted from direct observation.',
  },
  {
    slug: 'fractured-light',
    title: 'Fractured Light',
    artist: 'Bilal Ahmed',
    medium: 'Acrylic on canvas',
    mediumGroup: 'Mixed Media',
    collection: 'New Voices',
    category: 'Contemporary',
    year: '2024',
    image: '/artwork/works/fractured-light.jpg',
    thumb: '/artwork/works/fractured-light-thumb.jpg',
    size: '110 × 140 cm',
    pricePkr: 165000,
    availability: 'Available',
    onView: false,
    artistNote:
      'Crisp geometric planes record how midday sun breaks across concrete courtyards and verandas.',
  },
  {
    slug: 'punjab-fields',
    title: 'Punjab Fields',
    artist: 'Hina Shah',
    medium: 'Silver gelatin print',
    mediumGroup: 'Painting',
    collection: 'City Stories',
    category: 'Photography',
    year: '2023',
    image: '/artwork/works/punjab-fields.jpg',
    thumb: '/artwork/works/punjab-fields-thumb.jpg',
    size: '80 × 120 cm',
    pricePkr: 72000,
    availability: 'Available',
    onView: false,
    artistNote:
      'Early-morning mist rising over canal-irrigated farmland just beyond the city’s outer ring.',
  },
]

export const featuredArtwork = artworks[0]

export function getArtwork(slug: string) {
  return artworks.find((artwork) => artwork.slug === slug)
}

export function getRelatedArtworks(slug: string, limit = 3) {
  const current = getArtwork(slug)
  if (!current) return artworks.slice(0, limit)

  const sameCollection = artworks.filter(
    (artwork) => artwork.slug !== slug && artwork.collection === current.collection,
  )
  const rest = artworks.filter(
    (artwork) =>
      artwork.slug !== slug && artwork.collection !== current.collection,
  )

  return [...sameCollection, ...rest].slice(0, limit)
}

export const selectedCategoryOptions = [
  'All',
  'Calligraphy',
  'Contemporary',
  'Photography',
] as const

export type SelectedCategoryFilter = (typeof selectedCategoryOptions)[number]

export const collectionOptions = [
  'All',
  'City Stories',
  'Heritage Lines',
  'New Voices',
] as const

export const mediumOptions = [
  'All',
  'Painting',
  'Mixed Media',
  'Works on Paper',
] as const

export type CollectionFilter = (typeof collectionOptions)[number]
export type MediumFilter = (typeof mediumOptions)[number]

export const exhibitions = [
  {
    title: 'Threads of Heritage',
    date: '18 Jul – 30 Aug 2026',
    curator: 'Curated by Imran Qureshi',
    description:
      'A group exhibition celebrating traditional miniature techniques reimagined by a new generation of Faisalabad artists.',
    status: 'Upcoming',
  },
  {
    title: 'Colour of the City',
    date: '2 – 30 June 2026',
    curator: 'Curated by Aliyah Khan',
    description:
      'Urban landscapes and street life capturing the energy of Faisalabad, its markets, and its clock tower.',
    status: 'On View',
  },
  {
    title: 'Artist Talk: The Living Line',
    date: '24 May 2026 · 5 PM',
    curator: 'Farhan Ali & Studio Guests',
    description:
      'An evening conversation with contemporary calligraphers on the meeting point of script and abstraction.',
    status: 'Past',
  },
] as const

export const galleryInfo = {
  name: 'AT Art Gallery',
  city: 'Faisalabad',
  rating: '4.8',
  reviews: '201',
  followers: '6,918',
  posts: '818',
  address:
    'Ground Floor, 19-Z Commercial Market, Block Z, Madina Town, Faisalabad 38000',
  shortAddress: '19-Z Commercial Market, Madina Town',
  phone: '0300 4442717',
  phoneHref: 'tel:+923004442717',
  smsHref: 'sms:+923004442717',
  hours: '12 PM – 8 PM',
  hoursShort: '12 to 8, daily',
  instagram: 'atartgalleryfaisalabad',
  instagramUrl: 'https://instagram.com/atartgalleryfaisalabad',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=AT+Art+Gallery+19-Z+Commercial+Market+Madina+Town+Faisalabad',
  mapEmbedUrl:
    'https://www.google.com/maps?q=AT+Art+Gallery+19-Z+Commercial+Market+Madina+Town+Faisalabad&output=embed',
}
