import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import TrendyPlants from './components/TrendyPlants'
import TopSelling from './components/TopSelling'
import CustomerReviews from './components/CustomerReviews'
import O2Plants from './components/O2Plants'
import Footer from './components/Footer'
export default function Home() {
  return (
    <main className="bg-[#1a1f1a] min-h-screen">
      <Navbar />
      <HeroSection />
      <TrendyPlants />
      <TopSelling />
      <CustomerReviews />
      <O2Plants />
      <Footer />
    </main>
  )
}