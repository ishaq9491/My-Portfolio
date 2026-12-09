import { EDU } from '../data'
export default function Education() {
  return (
    <section id="education" className="sec">
      <h2 className="st fade">Edu<span className="gt">cation</span></h2>
      <div className="vt">
        {EDU.map(([d, s, y, g]) => (
          <div className="vi fade" key={d}><i className="dot" /><span className="pill">{y}</span><h3>{d}</h3><p>{s}</p><b className="gt">{g}</b></div>
        ))}
      </div>
    </section>
  )
}
