import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.1 })
    document.querySelectorAll('.fade').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (<><div className="bg" aria-hidden="true" /><Navbar /><main><Hero /><About /><Skills /><Experience /><Projects /><Education /><Certifications /><Achievements /><Contact /></main><Footer /></>)
}
