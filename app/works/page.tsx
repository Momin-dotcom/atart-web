import type { Metadata } from 'next'
import { getCatalogArtworks } from '@/lib/catalog'
import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { SelectedWorks } from '@/src/components/selected-works'
import { MinimalFooter } from '@/src/components/minimal-footer'

export const metadata: Metadata = {
  title: 'Works',
  description:
    'Selected works and acquisitions at AT Art Gallery in Faisalabad across Calligraphy, Contemporary, and Photography.',
}

export default async function WorksPage() {
  const artworks = await getCatalogArtworks()

  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main" className="subpage">
        <SelectedWorks items={artworks} />
      </main>
      <MinimalFooter />
    </>
  )
}
