import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import GoogleReviewsSection from './components/GoogleReviewsSection'
import BrandStrip from './components/BrandStrip'
import FloatingContact from './components/FloatingContact'
import HeroSection from './components/HeroSection'
import ServicesSection from './components/ServicesSection'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import TopBar from './components/TopBar'
import { useGoogleReviews } from './hooks/useGoogleReviews'

function App() {
  const { googleReviews, reviewsError } = useGoogleReviews()

  return (
    <>
      <TopBar />
      <SiteHeader />
      <main>
        <HeroSection googleReviews={googleReviews} />
        <BrandStrip />
        <ServicesSection />
        <AboutSection />
        <GoogleReviewsSection googleReviews={googleReviews} reviewsError={reviewsError} />
        <ContactSection />
      </main>
      <SiteFooter />
      <FloatingContact />
    </>
  )
}

export default App
