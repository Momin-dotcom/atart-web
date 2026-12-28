import type { Metadata } from 'next'
import Link from 'next/link'
import { isSanityConfigured } from '@/lib/catalog'
import { SiteHeader } from '@/components/site-header'
import { MinimalFooter } from '@/src/components/minimal-footer'

export const metadata: Metadata = {
  title: 'Studio CMS',
  description: 'Private gallery management studio for AT Art Gallery.',
  robots: { index: false, follow: false },
}

export default function StudioPage() {
  const configured = isSanityConfigured()
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID

  return (
    <>
      <SiteHeader />
      <main id="main" className="subpage">
        <section className="studio-gate">
          <div className="studio-gate__inner">
            <p className="studio-gate__eyebrow">CLIENT STUDIO — SANITY CMS</p>
            <h1 className="studio-gate__title">
              {configured
                ? 'Sanity CMS is connected.'
                : 'Connect Sanity to manage inventory.'}
            </h1>
            <p className="studio-gate__copy">
              {configured
                ? `Connected to Sanity project "${projectId}". Authorized editors can manage artworks, PKR pricing, availability, Founder’s Story chapters, and Homes & Offices installations directly in Sanity Studio.`
                : 'Add NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET to .env.local to switch from local gallery data to live Sanity CMS updates. Schema definitions are ready in sanity/schemaTypes/index.ts.'}
            </p>

            <div className="studio-gate__actions">
              {configured && (
                <a
                  href={`https://www.sanity.io/manage/personal/project/${projectId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-form__submit"
                >
                  Open Sanity Project Dashboard
                </a>
              )}
              <Link href="/works" className="studio-gate__secondary">
                Return to Works
              </Link>
            </div>
          </div>
        </section>
      </main>
      <MinimalFooter />
    </>
  )
}
