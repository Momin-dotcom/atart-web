import type { Metadata } from 'next'
import { getSpaceInstallations } from '@/lib/catalog'
import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { SpacesShowcase } from '@/src/components/spaces-showcase'
import { MinimalFooter } from '@/src/components/minimal-footer'

export const metadata: Metadata = {
  title: 'Homes & Offices',
  description:
    'Completed artworks from AT Art Gallery installed in private residences and offices across Faisalabad and Pakistan.',
}

export default async function SpacesPage() {
  const installations = await getSpaceInstallations()

  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main" className="subpage">
        <SpacesShowcase installations={installations} />
      </main>
      <MinimalFooter />
    </>
  )
}
