import type { Metadata } from 'next'
import { getFounderStory } from '@/lib/catalog'
import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { FounderStory } from '@/src/components/founder-story'
import { MinimalFooter } from '@/src/components/minimal-footer'

export const metadata: Metadata = {
  title: 'Founder’s Story',
  description:
    'The personal story, struggles, and Faisalabad roots behind AT Art Gallery.',
}

export default async function StoryPage() {
  const story = await getFounderStory()

  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main" className="subpage">
        <FounderStory data={story} />
      </main>
      <MinimalFooter />
    </>
  )
}
