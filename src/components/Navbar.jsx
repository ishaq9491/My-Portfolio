import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
const NAV = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact']
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [sc, setSc] = useState(false)
  useEffect(() => { const f = () => setSc(scrollY > 20); f(); addEventListener('scroll', f); return () => removeEventListener('scroll', f) }, [])
  return (
    <header className={'nav' + (sc ? ' sc' : '')}>
      <a href="#home" className="logo">ISHAQ<span>.</span></a>
      <nav aria-label="Primary" className={open ? 'links open' : 'links'}>
        {NAV.map(n => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}>{n}</a>)}
        <a href="#contact" className="btn grad sm" onClick={() => setOpen(false)}>Let's Connect</a>
      </nav>
      <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </header>
  )
}
