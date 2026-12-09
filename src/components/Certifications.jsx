import { Award } from 'lucide-react'
import { CERTS } from '../data'
export default function Certifications() {
  return (
    <section className="sec" aria-labelledby="c">
      <h2 id="c" className="st fade">Certi<span className="gt">fications</span></h2>
      <div className="three">
        {CERTS.map(([o, t, d]) => <div className="card fade" key={t}><Award className="ac" /><span className="pill">{o}</span><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </section>
  )
}
