import HeroSection       from '@/components/HeroSection'
import AboutSection      from '@/components/AboutSection'
import EventsSection     from '@/components/EventsSection'
import MinistriesSection from '@/components/MinistriesSection'
import SermoesSection    from '@/components/SermoesSection'
import CTABanner         from '@/components/CTABanner'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <EventsSection />
      <MinistriesSection />
      <SermoesSection />
      <CTABanner />
    </>
  )
}
