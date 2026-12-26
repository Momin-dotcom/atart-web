import { Suspense } from 'react'
import type { Metadata } from 'next'
import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { ContactSection } from '@/src/components/contact-section'
import { MinimalFooter } from '@/src/components/minimal-footer'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Plan a visit or private viewing at AT Art Gallery in Madina Town, Faisalabad. Open daily from 12 PM to 8 PM.',
}

export default function ContactPage() {
  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main" className="subpage">
        <Suspense fallback={null}>
          <ContactSection />
        </Suspense>
      </main>
      <MinimalFooter />
    </>
  )
}
