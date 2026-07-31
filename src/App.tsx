import CustomCursor from './components/effects/CustomCursor'
import ParticleField from './components/effects/ParticleField'
import Footer from './components/layout/Footer'
import TopBar from './components/layout/TopBar'
import About from './components/sections/About'
import Certificates from './components/sections/Certificates'
import Contact from './components/sections/Contact'
import Experience from './components/sections/Experience'
import Hero from './components/sections/Hero'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'

export default function App() {
  return (
    <>
      {/* ambient layers, pinned behind the page */}
      <CustomCursor />
      <ParticleField />

      <TopBar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
