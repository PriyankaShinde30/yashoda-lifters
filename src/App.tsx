import CustomCursor from './components/CustomCursor'
import Ticker from './components/Ticker'
import Header from './components/Header'
import Hero from './components/Hero'
import Fleet from './components/Fleet'
import Stats from './components/Stats'
import WhyChooseUs from './components/WhyChooseUs'
import Industries from './components/Industries'
import Gallery from './components/Gallery'
// import Testimonials from './components/Testimonials' // no real client testimonials yet — re-enable once we have some
import Coverage from './components/Coverage'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <CustomCursor />
      <Ticker />
      <Header />
      <Hero />
      <Fleet />
      <Stats />
      <WhyChooseUs />
      <Industries />
      <Gallery />
      {/* <Testimonials /> — no real client testimonials yet, re-enable once we have some */}
      <Coverage />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}

