export type SpaceType = 'Residence' | 'Office'

export type SpacePhoto = {
  src: string
  caption: string
}

export type SpaceInstallation = {
  id: string
  title: string
  spaceType: SpaceType
  room: string
  location: string
  artworkTitle: string
  artist: string
  dimensions: string
  photo: string
  caption: string
  story: string
  gallery: SpacePhoto[]
  artworkSlug?: string
}

export const spaceFilterOptions = ['All', 'Residences', 'Offices'] as const
export type SpaceFilter = (typeof spaceFilterOptions)[number]

export const spaceInstallations: SpaceInstallation[] = [
  {
    id: 'madina-town-drawing-room',
    title: 'Private Residence, Madina Town',
    spaceType: 'Residence',
    room: 'Main Living Room',
    location: 'Faisalabad',
    artworkTitle: 'Crimson Reverie',
    artist: 'Aliyah Khan',
    dimensions: '90 × 120 cm · Natural Oak Frame',
    photo: '/artwork/gallery-interior.jpg',
    caption:
      'Anchored above a low travertine console, the warm madder glazes soften late-afternoon light across lime-plaster walls.',
    story:
      'The homeowners wanted a single anchor piece that could hold a tall lime-plaster wall without feeling formal or distant. Crimson Reverie was floated in natural oak so the raw linen edge remained visible, catching warm west light through the courtyard doors every afternoon.',
    gallery: [
      {
        src: '/artwork/gallery-interior.jpg',
        caption: 'Full wall elevation — natural daylight across the main room',
      },
      {
        src: '/artwork/works/crimson-reverie.jpg',
        caption: 'Close view of the surface pigment and layered madder glaze',
      },
      {
        src: '/artwork/works/still-life-in-red.jpg',
        caption: 'Companion study hung along the adjoining reading alcove',
      },
    ],
    artworkSlug: 'crimson-reverie',
  },
  {
    id: 'canal-road-studio-office',
    title: 'Architectural Practice, Canal Road',
    spaceType: 'Office',
    room: 'Principal Boardroom',
    location: 'Faisalabad',
    artworkTitle: 'Word & Colour',
    artist: 'Farhan Ali',
    dimensions: '100 × 100 cm · Matte Charcoal Frame',
    photo: '/artwork/works/word-and-colour.jpg',
    caption:
      'Placed as the sole focal point on an acoustic timber wall, bringing calligraphic movement into a minimalist workspace.',
    story:
      'Designed around concrete, teak, and quiet glass partitions, the principal boardroom needed a work with structural clarity rather than decorative colour. Word & Colour sits centred at eye level behind the conference table, framed in matte charcoal to echo the steel window mullions.',
    gallery: [
      {
        src: '/artwork/works/word-and-colour.jpg',
        caption: 'Primary elevation — 100 × 100 cm square format on timber panelling',
      },
      {
        src: '/artwork/gallery-interior.jpg',
        caption: 'Sightline from the studio entrance toward the boardroom wall',
      },
      {
        src: '/artwork/works/fractured-light.jpg',
        caption: 'Secondary piece placed in the partners’ consultation room',
      },
    ],
    artworkSlug: 'word-and-colour',
  },
  {
    id: 'gulberg-courtyard-home',
    title: 'Courtyard Residence, Gulberg',
    spaceType: 'Residence',
    room: 'Dining & Reading Wall',
    location: 'Lahore',
    artworkTitle: 'Golden Threads',
    artist: 'Imran Qureshi',
    dimensions: '60 × 80 cm · Museum Glass Float',
    photo: '/artwork/works/golden-threads.jpg',
    caption:
      'Hand-burnished gold leaf catches warm dining-room sconces in the evening without overpowering the surrounding stone.',
    story:
      'Rather than hanging a single oversized canvas, this dining wall was curated around intimacy and close viewing. Golden Threads sits beneath low-glare museum glass so guests can read the fine wasli brushwork and burnished leaf up close.',
    gallery: [
      {
        src: '/artwork/works/golden-threads.jpg',
        caption: 'Detail of the gold leaf and gouache work under warm sconce light',
      },
      {
        src: '/artwork/gallery-interior.jpg',
        caption: 'Evening perspective showing framing proportion against the wall',
      },
      {
        src: '/artwork/works/clock-tower-at-dusk.jpg',
        caption: 'Archival print hung along the hallway leading to the dining room',
      },
    ],
    artworkSlug: 'golden-threads',
  },
  {
    id: 'textile-hq-reception',
    title: 'Textile House Headquarters',
    spaceType: 'Office',
    room: 'Executive Reception',
    location: 'Faisalabad',
    artworkTitle: 'The Weaver',
    artist: 'Sana Malik',
    dimensions: '75 × 100 cm · Stretched Raw Linen',
    photo: '/artwork/works/the-weaver.jpg',
    caption:
      'Selected to honor the city’s textile heritage at the entrance of a third-generation mill office.',
    story:
      'For a family-run textile house welcoming international buyers, the reception wall needed an authentic link to Faisalabad’s craft rather than generic corporate prints. The Weaver greets visitors immediately inside the lobby, paired with archival landscape studies along the executive corridor.',
    gallery: [
      {
        src: '/artwork/works/the-weaver.jpg',
        caption: 'Main reception focal wall — oil on canvas, 75 × 100 cm',
      },
      {
        src: '/artwork/works/punjab-fields.jpg',
        caption: 'Corridor companion photograph documenting Punjab’s cotton belt',
      },
      {
        src: '/artwork/gallery-interior.jpg',
        caption: 'Lighting and hanging alignment study prior to final installation',
      },
    ],
    artworkSlug: 'the-weaver',
  },
]

export function getSpaceInstallation(id: string): SpaceInstallation | undefined {
  return spaceInstallations.find((item) => item.id === id)
}
