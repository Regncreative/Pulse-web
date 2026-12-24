import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { PressStrip } from '@/components/sections/PressStrip'
import { WhatsNew } from '@/components/sections/WhatsNew'
import { Translate } from '@/components/sections/Translate'
import { ProductDemo } from '@/components/sections/ProductDemo'
import { Features } from '@/components/sections/Features'
import { WhyPulse } from '@/components/sections/WhyPulse'
import { DownloadSection } from '@/components/sections/DownloadSection'
import { FAQ } from '@/components/sections/FAQ'
import { Footer } from '@/components/sections/Footer'
import { JsonLd } from '@/components/JsonLd'
import { SITE } from '@/lib/constants'
import { fetchLatestRelease } from '@/lib/github'
import { LanguageProvider } from '@/lib/i18n'

export default async function Home() {
  const release = await fetchLatestRelease()

  return (
    <LanguageProvider>
      <JsonLd version={release.version} downloadUrl={SITE.microsoftStore} />
      <Navbar />
      <main className="flex-1">
        <Hero version={release.version} />
        <PressStrip />
        <WhatsNew />
        <Translate />
        <ProductDemo />
        <Features />
        <WhyPulse />
        <DownloadSection version={release.version} releaseUrl={release.url} />
        <FAQ />
      </main>
      <Footer releaseUrl={release.url} />
    </LanguageProvider>
  )
}
