/**
 * Sanity Studio schema definitions for AT Art Gallery.
 * Connect by setting NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET
 * in .env.local and deploying Sanity Studio with these schemas.
 */

export const artworkSchema = {
  name: 'artwork',
  title: 'Artwork',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'artist', title: 'Artist', type: 'string' },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: { list: ['Calligraphy', 'Contemporary', 'Photography'] },
    },
    { name: 'medium', title: 'Medium', type: 'string' },
    { name: 'size', title: 'Dimensions (e.g. 90 × 120 cm)', type: 'string' },
    { name: 'year', title: 'Year', type: 'string' },
    { name: 'pricePkr', title: 'Price (PKR)', type: 'number' },
    {
      name: 'availability',
      title: 'Availability',
      type: 'string',
      options: { list: ['Available', 'Reserved', 'Sold'] },
    },
    { name: 'onView', title: 'Currently on View in Gallery', type: 'boolean' },
    { name: 'artistNote', title: 'Artist Note', type: 'text' },
    { name: 'image', title: 'Artwork Image', type: 'image', options: { hotspot: true } },
  ],
} as const

export const founderStorySchema = {
  name: 'founderStory',
  title: 'Founder Story',
  type: 'document',
  fields: [
    { name: 'founderName', title: 'Founder Name', type: 'string' },
    { name: 'role', title: 'Role', type: 'string' },
    { name: 'location', title: 'Location', type: 'string' },
    { name: 'headline', title: 'Headline', type: 'string' },
    { name: 'portrait', title: 'Portrait / Studio Photo', type: 'image', options: { hotspot: true } },
    { name: 'portraitCaption', title: 'Portrait Caption', type: 'string' },
    { name: 'openingLetter', title: 'Opening Letter Paragraphs', type: 'array', of: [{ type: 'text' }] },
    {
      name: 'chapters',
      title: 'Chapters',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'index', title: 'Number (01, 02...)', type: 'string' },
            { name: 'label', title: 'Chapter Label', type: 'string' },
            { name: 'heading', title: 'Heading', type: 'string' },
            { name: 'paragraphs', title: 'Paragraphs', type: 'array', of: [{ type: 'text' }] },
            { name: 'pullQuote', title: 'Pull Quote', type: 'text' },
            { name: 'photo', title: 'Chapter Photo', type: 'image', options: { hotspot: true } },
            { name: 'photoCaption', title: 'Photo Caption', type: 'string' },
          ],
        },
      ],
    },
    {
      name: 'milestones',
      title: 'Milestones',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'year', title: 'Year', type: 'string' },
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'note', title: 'Note', type: 'text' },
          ],
        },
      ],
    },
  ],
} as const

export const spaceInstallationSchema = {
  name: 'spaceInstallation',
  title: 'Installed Space (Home / Office)',
  type: 'document',
  fields: [
    { name: 'title', title: 'Space Title', type: 'string' },
    {
      name: 'spaceType',
      title: 'Space Type',
      type: 'string',
      options: { list: ['Residence', 'Office'] },
    },
    { name: 'room', title: 'Room', type: 'string' },
    { name: 'location', title: 'City / Area', type: 'string' },
    { name: 'artworkTitle', title: 'Artwork Title', type: 'string' },
    { name: 'artist', title: 'Artist', type: 'string' },
    { name: 'dimensions', title: 'Dimensions & Frame', type: 'string' },
    { name: 'photo', title: 'Cover Room Photo', type: 'image', options: { hotspot: true } },
    { name: 'caption', title: 'Short Placement Note', type: 'text' },
    { name: 'story', title: 'Full Placement Story', type: 'text' },
    {
      name: 'gallery',
      title: 'Space Photo Gallery',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'image', title: 'Photograph', type: 'image', options: { hotspot: true } },
            { name: 'caption', title: 'Caption', type: 'string' },
          ],
        },
      ],
    },
    { name: 'artworkSlug', title: 'Linked Artwork Slug (optional)', type: 'string' },
  ],
} as const

export const exhibitionSchema = {
  name: 'exhibition',
  title: 'Exhibition / Event',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'date', title: 'Dates', type: 'string' },
    { name: 'curator', title: 'Curator / Artist', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['On View', 'Upcoming', 'Past'] },
    },
  ],
} as const

export const schemaTypes = [
  artworkSchema,
  founderStorySchema,
  spaceInstallationSchema,
  exhibitionSchema,
]
