import { ExperienceProvider } from '@/components/experience/experience-provider'
import { Intro } from '@/components/experience/intro'
import { SiteHeader } from '@/components/experience/site-header'
import { Approach } from '@/components/sections/approach'
import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Portal } from '@/components/sections/portal'
import { Services } from '@/components/sections/services'
import { Studio } from '@/components/sections/studio'
import { Work } from '@/components/sections/work'

export default function Page() {
  return (
    <ExperienceProvider>
      <Intro />
      <SiteHeader />
      <main>
        <Hero />
        <Studio />
        <Portal />
        <Services />
        <div id="work">
          <Work />
        </div>
        <Approach />
        <Contact />
      </main>
    </ExperienceProvider>
  )
}
