import type { Metadata } from 'next'
import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { Programme } from '@/components/programme'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Calendar',
  description:
    'Exhibitions, openings, and artist conversations scheduled at AT Art Gallery in Faisalabad.',
}

export default function CalendarPage() {
  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main" className="subpage">
        <Programme />
      </main>
      <SiteFooter />
    </>
  )
}
