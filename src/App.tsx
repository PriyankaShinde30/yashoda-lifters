import Header from './components/Header'
import Hero from './components/Hero'
import Fleet from './components/Fleet'
import WhyChooseUs from './components/WhyChooseUs'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <Hero />
      <Fleet />
      <WhyChooseUs />
    </div>
  )
}

