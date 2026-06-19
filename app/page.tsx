import { Header } from '@/components/gravit-page/header'
import { Hero } from '@/components/gravit-page/hero'
import { TrustSection } from '@/components/gravit-page/trust-section'
import { Challenge } from '@/components/gravit-page/challenge'

export default function Page() {
  return (
    <main className="w-full bg-slate-950">
      <Header />
      <Hero />
      <TrustSection />
      <Challenge />
    </main>
  )
}
