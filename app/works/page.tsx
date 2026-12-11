import type { Metadata } from 'next'
import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { Collection } from '@/components/collection'
import { WallNote } from '@/components/wall-note'
import { Loupe } from '@/components/loupe'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Works',
  description:
    'Eight works on the current hang at AT Art Gallery in Faisalabad, with collection and medium filters and a close-looking loupe room.',
}

export default function WorksPage() {
  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main" className="subpage">
        <Collection />
        <WallNote />
        <Loupe />
      </main>
      <SiteFooter dark />
    </>
  )
}
