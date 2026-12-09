import { useState } from 'react'
import { Mail, Phone, Linkedin, Github, MapPin } from 'lucide-react'
import { CONTACT, LINKS } from '../config'
export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' })
  const [note, setNote] = useState('')
  const on = k => e => setF({ ...f, [k]: e.target.value })
  const submit = e => {
    e.preventDefault()
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(f.message + '\n\n— ' + f.name + ' (' + f.email + ')')}`
    setNote('Your email app should now open with the message prepared. It is only sent when you press Send there.')
  }
  return (
    <section id="contact" className="sec">
      <h2 className="st fade">Let's <span className="gt">Connect</span></h2>
      <div className="two">
        <div className="fade">
          <p>I'm actively seeking entry-level Java Developer opportunities. I'm excited to learn, collaborate, and contribute to meaningful software development projects.</p>
          <h3 className="nm">Shaik Ishaq</h3>
          <ul className="cl">
            <li><Phone size={18} /> {CONTACT.phoneLabel}</li>
            <li><Mail size={18} /> {CONTACT.email}</li>
            <li><MapPin size={18} /> Nellore, Andhra Pradesh, India</li>
          </ul>
          <div className="btns">
            <a className="btn grad" href={`mailto:${CONTACT.email}`}><Mail size={16} /> Email</a>
            <a className="btn out" href={`tel:${CONTACT.phone}`}><Phone size={16} /> Call</a>
            {LINKS.linkedin && <a className="btn out" href={LINKS.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>}
            {LINKS.github && <a className="btn out" href={LINKS.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>}
          </div>
        </div>
        <form onSubmit={submit} className="card fade">
          {['name', 'email', 'subject'].map(k => <label key={k}>{k[0].toUpperCase() + k.slice(1)}<input required type={k === 'email' ? 'email' : 'text'} value={f[k]} onChange={on(k)} /></label>)}
          <label>Message<textarea required rows="4" value={f.message} onChange={on('message')} /></label>
          <button className="btn grad" type="submit">Send Message</button>
          {note && <p className="note" role="status">{note}</p>}
        </form>
      </div>
    </section>
  )
}
