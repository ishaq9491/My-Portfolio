import profile from '../assets/ishaq-profile.jpg'
import { GraduationCap, Briefcase, FolderGit2 } from 'lucide-react'
export default function About() {
  const hl = [[GraduationCap, 'B.Tech CSE Graduate'], [Briefcase, 'Java Full Stack Development Intern'], [FolderGit2, '2 Academic Projects']]
  return (
    <section id="about" className="sec">
      <h2 className="st fade">About <span className="gt">Me</span></h2>
      <div className="two">
        <div className="fade">
          <p>I'm Shaik Ishaq, a Computer Science Engineering graduate with a strong foundation in Core Java, Object-Oriented Programming, backend development, and database management.</p>
          <p>I completed my Java Full Stack Development internship at ExcelR, Hyderabad, where I gained practical experience working with Java, JDBC, Servlets, JSP, MySQL, and web technologies.</p>
          <p>Through academic projects, I explored application development and communication security analysis using SBERT and machine learning models.</p>
          <p>As a fresher, I'm eager to apply my technical knowledge, learn from experienced developers, and contribute to real-world software development projects.</p>
        </div>
        <div className="hls">
          <img className="avatar fade" src={profile} alt="Shaik Ishaq" width="96" height="96" loading="lazy" decoding="async" />{hl.map(([I, t]) => <div className="card fade" key={t}><I size={26} /><b>{t}</b></div>)}</div>
      </div>
    </section>
  )
}
