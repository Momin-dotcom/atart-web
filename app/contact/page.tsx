import type { Metadata } from 'next'
import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { Visit } from '@/components/visit'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Plan a visit to AT Art Gallery at 19-Z Commercial Market, Madina Town, Faisalabad. Open daily from 12 PM to 8 PM.',
}

export default function ContactPage() {
  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main" className="subpage subpage--dark">
        <Visit />
      </main>
      <SiteFooter dark />
    </>
  )
}
