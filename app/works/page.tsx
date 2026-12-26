import type { Metadata } from 'next'
import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { SelectedWorks } from '@/src/components/selected-works'
import { MinimalFooter } from '@/src/components/minimal-footer'

export const metadata: Metadata = {
  title: 'Works',
  description:
    'Selected works at AT Art Gallery in Faisalabad across Calligraphy, Contemporary, and Photography.',
}

export default function WorksPage() {
  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main" className="subpage">
        <SelectedWorks />
      </main>
      <MinimalFooter />
    </>
  )
}
