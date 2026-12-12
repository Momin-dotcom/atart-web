import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { Landing } from '@/components/landing'
import { SelectedWorks } from '@/src/components/selected-works'
import { StorySection } from '@/src/components/story-section'
import { CalendarSection } from '@/src/components/calendar-section'
import { ContactSection } from '@/src/components/contact-section'
import { MinimalFooter } from '@/src/components/minimal-footer'

export default function Home() {
  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main">
        <Landing />
        <SelectedWorks />
        <StorySection />
        <CalendarSection />
        <ContactSection />
      </main>
      <MinimalFooter />
    </>
  )
}
