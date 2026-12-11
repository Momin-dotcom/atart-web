import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { Landing } from '@/components/landing'
import { Visit } from '@/components/visit'
import { SiteFooter } from '@/components/site-footer'

export default function Home() {
  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main">
        <Landing />
        <Visit />
      </main>
      <SiteFooter dark />
    </>
  )
}
