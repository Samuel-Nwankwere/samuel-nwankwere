import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import Projects from '../components/Projects.jsx'
import Services from '../components/Services.jsx'
import Skills from '../components/Skills.jsx'
import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <Skills />
        
        <Contact />
      </main>
      <Footer />
    </>
  )
}
