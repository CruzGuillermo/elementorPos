import Footer from './components/Footer'
import Contact from './components/Contact'
import Faq from './components/Faq'
import Navbar from './components/Navbar'

import Hero from './components/Hero'
import DisponibilidadSO from './components/DisponibilidadSO'
import DemoEnVivo from './components/DemoEnVivo'

import Funcionalidades from './components/Funcionalidades'
import Benefits from './components/Benefits'
import Rubros from './components/Rubros'
import Features from './components/Features'
import WhatsappFloatButton from "./components/WhatsappFloatButton";

function App() {
  return (
    <div>
      <Navbar />
      <main>
  <Hero />
  <DemoEnVivo />
  <Funcionalidades />
  <Rubros />
  <Features />
  <Benefits />
  <Contact />
  <Faq />
  <DisponibilidadSO />
      </main>
      <Footer />
      <WhatsappFloatButton />
    </div>
  )
}

export default App
