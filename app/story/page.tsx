import type { Metadata } from 'next'
import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { About } from '@/components/about'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Story',
  description:
    'An independent contemporary art gallery on the ground floor of 19-Z Commercial Market in Madina Town, Faisalabad.',
}

export default function StoryPage() {
  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main" className="subpage subpage--paper-2">
        <About />
      </main>
      <SiteFooter />
    </>
  )
}
