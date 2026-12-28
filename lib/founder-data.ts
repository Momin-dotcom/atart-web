export type FounderChapter = {
  index: string
  label: string
  heading: string
  paragraphs: string[]
  pullQuote?: string
  photo?: string
  photoCaption?: string
}

export type FounderMilestone = {
  year: string
  title: string
  note: string
}

export type FounderStoryData = {
  founderName: string
  role: string
  location: string
  headline: string
  portrait: string
  portraitCaption: string
  openingLetter: string[]
  chapters: FounderChapter[]
  milestones: FounderMilestone[]
}

export const founderStoryData: FounderStoryData = {
  founderName: 'AT Art Gallery Founder',
  role: 'Founder & Curator',
  location: 'Madina Town, Faisalabad',
  headline: 'Building a quiet room for art in a city built on looms.',
  portrait: '/artwork/gallery-interior.jpg',
  portraitCaption: 'The gallery room, 19-Z Commercial Market, Madina Town',
  openingLetter: [
    'Before there was a white wall or a framed catalogue, there were rolled canvases leaning against a single desk and a question almost everyone asked: why open a contemporary art gallery in Faisalabad instead of Lahore or Karachi?',
    'This page is the honest answer—the years of hesitation, the empty afternoons when nobody walked through the door, and the artists who kept painting anyway until the city began to pause and look.',
  ],
  chapters: [
    {
      index: '01',
      label: 'The Beginning',
      heading: 'Starting with no blueprint and one borrowed wall.',
      paragraphs: [
        'Faisalabad has always been a city of makers—textiles, dyed threads, hand-cut geometry—yet fine art was treated as something you travelled to another city to see. In the early days, studio visits meant driving across narrow lanes with a sketchbook and convincing young painters that their work belonged on a proper wall, not folded in a cupboard.',
        'There were no institutional grants and no collector mailing list. The first hang was lit with hardware-store track lamps, hand-measured with string, and opened to twelve friends who stayed until midnight talking about pigment and paper.',
      ],
      pullQuote:
        '“Nobody tells you how quiet the first year of an independent gallery is. You learn to sweep the floor, straighten the frames, and believe in the work even when the room is empty.”',
    },
    {
      index: '02',
      label: 'The Struggles',
      heading: 'Convincing a market to value slow, handmade work.',
      paragraphs: [
        'Sustaining original art meant refusing shortcuts. Mass-printed decor was cheaper and faster, and more than once we were told that originals would never sell outside metropolitan hubs. Rent came due whether a painting found a home or not.',
        'What kept the doors open was integrity toward the artists: paying fairly, refusing to crop or rush a canvas to fit a sofa, and taking the time to explain to every walk-in visitor why an oil glaze or a sheet of hand-burnished wasli carries a lifetime of craft.',
      ],
      photo: '/artwork/works/the-weaver.jpg',
      photoCaption:
        'From the studio archive — studies rooted in Faisalabad’s craft and rhythm.',
    },
    {
      index: '03',
      label: 'Today',
      heading: 'A room where work meets real homes and working spaces.',
      paragraphs: [
        'Today, AT Art Gallery is still on the ground floor in Madina Town—still free to enter, still unhurried. Works that began on easels across Punjab now hang in family drawing rooms, architectural studios, and offices across Pakistan.',
        'Every piece we show carries both the artist’s discipline and the quiet persistence it took to build a permanent home for art right here.',
      ],
    },
  ],
  milestones: [
    {
      year: '2019',
      title: 'First studio gatherings',
      note: 'Informal critiques and private viewings with painters and calligraphers across Faisalabad.',
    },
    {
      year: '2021',
      title: 'Opening the doors in Madina Town',
      note: 'Established the ground-floor gallery space at 19-Z Commercial Market with free daily entry.',
    },
    {
      year: '2023',
      title: 'First regional placements',
      note: 'Original works placed into private residences and corporate interiors in Faisalabad, Lahore, and Islamabad.',
    },
    {
      year: '2026',
      title: 'Open archive & online acquisitions',
      note: 'Bringing the full hang, artist stories, and crated nationwide delivery directly to collectors.',
    },
  ],
}
