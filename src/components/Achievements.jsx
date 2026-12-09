import { Trophy } from 'lucide-react'
export default function Achievements() {
  return (
    <section className="sec" aria-labelledby="a">
      <h2 id="a" className="st fade">Achievements <span className="gt">&amp; Recognition</span></h2>
      <div className="two">
        <div className="card ach fade"><Trophy size={34} /><span className="pill">1st Prize</span><h3>Poster Presentation on "AI in CSE"</h3><p>UDBHAV, the national-level student fest of Andhra Engineering College.</p></div>
        <div className="card ach fade"><Trophy size={34} /><span className="pill">2nd Prize</span><h3>APPUSMA Talent Test</h3><p>Nellore District Level.</p></div>
      </div>
    </section>
  )
}
