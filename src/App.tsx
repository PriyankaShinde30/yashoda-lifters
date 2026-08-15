import Header from './components/Header'
import Hero from './components/Hero'
import Fleet from './components/Fleet'
import Stats from './components/Stats'
import WhyChooseUs from './components/WhyChooseUs'
import Industries from './components/Industries'
import Gallery from './components/Gallery'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <Hero />
      <Fleet />
      <Stats />
      <WhyChooseUs />
      <Industries />
      <Gallery />
    </div>
  )
}

