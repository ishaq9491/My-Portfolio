import { SKILLS } from '../data'
export default function Skills() {
  return (
    <section id="skills" className="sec">
      <h2 className="st fade">Technical <span className="gt">Expertise</span></h2>
      <div className="bento">
        {SKILLS.map(({ t, i: I, s, wide }) => (
          <div className={'card sk fade' + (wide ? ' wide' : '')} key={t}>
            <div className="ic"><I size={22} /></div><h3>{t}</h3>
            <ul>{s.map(x => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}
