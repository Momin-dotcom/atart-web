import type { Metadata } from 'next'
import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { StorySection } from '@/src/components/story-section'
import { MinimalFooter } from '@/src/components/minimal-footer'

export const metadata: Metadata = {
  title: 'Story',
  description:
    'Curatorial statement and Faisalabad roots of AT Art Gallery in Madina Town.',
}

export default function StoryPage() {
  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main" className="subpage subpage--paper-2">
        <StorySection />
      </main>
      <MinimalFooter />
    </>
  )
}
