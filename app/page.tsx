import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { SoundWaves } from "@/components/sound-waves"

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <SoundWaves />
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <Contact />
      </div>
    </main>
  )
}
