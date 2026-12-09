import { Github } from 'lucide-react'
import { LINKS } from '../config'
const Tags = ({ t }) => <div className="tags">{t.map(x => <span key={x}>{x}</span>)}</div>
const Repo = ({ url }) => url ? <a className="btn out" href={url} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a> : null
export default function Projects() {
  return (
    <section id="projects" className="sec">
      <h2 className="st fade">Featured <span className="gt">Projects</span></h2>
      <article className="proj fade">
        <div className="pi">
          <span className="pill">PROJECT 01</span>
          <h3>Banking Management System</h3>
          <p>Developed a Banking Management System to manage customer accounts and banking transactions.</p>
          <ul><li>Account Creation</li><li>Login Authentication</li><li>Balance Enquiry</li><li>Deposits and Withdrawals</li><li>Fund Transfers</li><li>JDBC and PreparedStatement integration</li><li>Customer records and transaction management</li></ul>
          <Tags t={['Core Java', 'JDBC', 'Servlets', 'JSP', 'MySQL', 'HTML', 'CSS', 'Apache Tomcat']} />
          <Repo url={LINKS.bankingRepo} />
        </div>
        <div className="viz dash" role="img" aria-label="Illustrative banking dashboard concept">
          <div className="side"><i /><i /><i /><i /></div>
          <div className="main">
            <div className="top"><span>Dashboard</span><em>Sample UI</em></div>
            <div className="bal"><small>Account Balance (sample)</small><b>₹ ••••••</b></div>
            <div className="acts"><span>Deposit</span><span>Withdraw</span><span>Transfer</span></div>
            {[68, 44, 82, 36].map((w, i) => <div className="tr" key={i}><i /><s style={{ width: w + '%' }} /><em /></div>)}
          </div>
        </div>
      </article>
      <article className="proj rev fade">
        <div className="viz net" role="img" aria-label="Illustrative communication security flow concept">
          <svg viewBox="0 0 420 300">
            <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stopColor="#8B5CF6" /><stop offset="1" stopColor="#22D3EE" /></linearGradient></defs>
            {[[50,70,150,150],[50,150,150,150],[50,230,150,150],[150,150,250,150],[250,150,350,80],[250,150,350,220]].map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} />)}
            {[[50,70],[50,150],[50,230]].map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r="12" />)}
            <rect x="120" y="125" width="60" height="50" rx="10" className="core" /><text x="131" y="155">SBERT</text>
            <rect x="220" y="125" width="60" height="50" rx="10" className="core" /><text x="231" y="155">Model</text>
            <rect x="330" y="62" width="80" height="34" rx="8" className="ok" /><text x="346" y="84">Secure</text>
            <rect x="330" y="203" width="80" height="34" rx="8" className="no" /><text x="338" y="225">Not Secure</text>
            <text x="22" y="285" className="cap">messages → features → classification</text>
          </svg>
        </div>
        <div className="pi">
          <span className="pill">PROJECT 02 · FINAL YEAR PROJECT</span>
          <h3>Railway Security Communication Using SBERT</h3>
          <p>Implemented text preprocessing and SBERT-based feature extraction to transform raw communication data into meaningful numerical representations.</p>
          <p className="lab">Implemented and evaluated:</p>
          <ul><li>Rule-Fit</li><li>Decision Tree</li><li>Extra Trees</li></ul>
          <p>Classified messages as Secure or Not Secure using Accuracy, Precision, Recall, and F1-score.</p>
          <Tags t={['SBERT', 'Machine Learning', 'Rule-Fit', 'Decision Tree', 'Extra Trees']} />
          <Repo url={LINKS.railwayRepo} />
        </div>
      </article>
    </section>
  )
}
