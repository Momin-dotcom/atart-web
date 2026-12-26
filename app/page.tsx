import { ScrollEngine } from '@/components/scroll-engine'
import { SiteHeader } from '@/components/site-header'
import { Landing } from '@/components/landing'

export default function Home() {
  return (
    <>
      <ScrollEngine />
      <SiteHeader />
      <main id="main">
        <Landing />
      </main>
    </>
  )
}
