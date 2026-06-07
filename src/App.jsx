import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Journey from './components/Journey.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Achievements from './components/Achievements.jsx'
import BeyondCode from './components/BeyondCode.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Journey />
        <Projects />
        <Skills />
        <Experience />
        <Achievements />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
