import { Linkedin, Github, ArrowRight, Download, Coffee, Terminal } from 'lucide-react'
import { LINKS } from '../config'
import profile from '../assets/ishaq-profile.jpg'
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hl fade">
        <p className="eyebrow">HELLO, I'M</p>
        <h1><span className="gt">Shaik Ishaq</span></h1>
        <h2 className="role">Java Developer | Java Full Stack Developer</h2>
        <span className="badge"><i /> FRESHER | OPEN TO ENTRY-LEVEL OPPORTUNITIES</span>
        <p className="lead">I'm a Computer Science Engineering graduate passionate about Java development, backend technologies, and building practical software applications. I enjoy solving problems and transforming ideas into functional applications.</p>
        <div className="btns">
          <a className="btn grad" href="#projects">Explore My Work <ArrowRight size={16} /></a>
          {LINKS.resume && <a className="btn out" href={LINKS.resume} download>Download Resume <Download size={16} /></a>}
        </div>
        <div className="soc">
          {LINKS.linkedin && <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>}
          {LINKS.github && <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>}
        </div>
      </div>
      <div className="hr fade">
        <div className="glow" aria-hidden="true" />
        <div className="frame">
          <img src={profile} alt="Portrait of Shaik Ishaq in a navy suit" width="440" height="544" fetchpriority="high" decoding="async" />
        </div>
        <span className="float f1"><Coffee size={16} /> Java</span>
        <span className="float f2"><Terminal size={16} /> {'</>'}</span>
      </div>
    </section>
  )
}
