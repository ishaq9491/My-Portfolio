import { Linkedin, Github, Mail } from 'lucide-react'
import { CONTACT, LINKS } from '../config'
export default function Footer() {
  return (
    <footer className="foot">
      <h3>SHAIK ISHAQ</h3>
      <p>Java Developer | Computer Science Graduate</p>
      <p className="q">"Building my journey, one line of code at a time."</p>
      <div className="soc">
        {LINKS.linkedin && <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>}
        {LINKS.github && <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>}
        <a href={`mailto:${CONTACT.email}`} aria-label="Email"><Mail size={18} /></a>
      </div>
      <small>© {new Date().getFullYear()} Shaik Ishaq. All rights reserved.</small>
    </footer>
  )
}
