import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, BarChart3, Code2, Database, Download, Github, Linkedin, Mail, Menu, Moon, Phone, ShieldCheck, Sun, X } from 'lucide-react';
import './styles.css';

const skills = [
  ['Microsoft Excel', 'Data & Reporting'], ['Power BI', 'Dashboards'], ['SQL', 'Databases'],
  ['Python', 'Basics'], ['Data Cleaning', 'Analytics'], ['Data Visualization', 'Reporting'],
  ['Frontend Development', 'Web Development'], ['Backend Development', 'Web Development'],
  ['Cybersecurity Practices', 'Security']
];
const experience = [
  { date: 'FEB 2026 — PRESENT', role: 'Telecaller', org: 'Xascom Info Solutions LLP', icon: Phone, points: [
    'Handled outbound and inbound customer calls to promote products and services.',
    'Explained product features, benefits, and offers to potential customers.',
    'Generated leads, followed up with prospects, and maintained customer relationships.',
    'Worked towards daily and monthly sales targets while ensuring customer satisfaction.'
  ]},
  { date: 'SEPT 2025 — FEB 2026', role: 'Data Analyst Trainee', org: 'Anudip Foundations', icon: BarChart3, points: [
    'Learned data analysis, data cleaning, data manipulation, and data visualization techniques.',
    'Worked with Microsoft Excel, SQL, and Power BI to organize, analyze, and interpret datasets.',
    'Created interactive dashboards and reports to identify trends, patterns, and business insights.',
    'Developed analytical and problem-solving skills through practical exercises and real-world data analysis projects.'
  ]}
];
const internships = [
  { date: 'OCT 2024 — DEC 2024', role: 'Full Stack Development', org: 'Shiash Info Solutions', icon: Code2, detail: 'Completed an intensive 3-month program with hands-on experience in frontend and backend development, databases, and real-time project building.' },
  { date: 'AUG 2024 — OCT 2024', role: 'Cyber Security Intern', org: 'Campalin Innovations', icon: ShieldCheck, detail: 'Completed a 2-month internship gaining experience in identifying vulnerabilities, implementing security measures, and core cybersecurity practices.' }
];
function App() {
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const nav = [['About', '#about'], ['Experience', '#experience'], ['Skills', '#skills'], ['Education', '#education'], ['Contact', '#contact']];
  return <div className={dark ? 'app dark' : 'app light'}>
    <header className="header"><a className="brand" href="#home"><span className="brand-mark">D<span>.</span></span><span>DHiyaneswaran<span className="muted">.dev</span></span></a>
      <nav className={menu ? 'nav open' : 'nav'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenu(false)}>{label}</a>)}</nav>
      <div className="header-actions"><button className="icon-btn" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><a className="small-cta" href="mailto:dhiyaneswaranv1@gmail.com">Let's talk <ArrowUpRight size={15}/></a><button className="icon-btn menu-btn" onClick={() => setMenu(!menu)} aria-label="Menu">{menu ? <X/> : <Menu/>}</button></div>
    </header>
    <main>
      <section className="hero section" id="home">
        <div className="hero-copy"><div className="eyebrow"><span className="pulse"></span> OPEN TO OPPORTUNITIES</div>
          <p className="kicker">HELLO, I'M</p><h1>Dhiyaneswaran <span>V.</span></h1>
          <h2>Full Stack Developer <i>·</i> Data Analytics Enthusiast</h2>
          <p className="intro">I enjoy building useful digital experiences and turning data into clear, meaningful insights. I bring together technical learning, customer communication, and a practical problem-solving mindset.</p>
          <div className="hero-buttons"><a className="primary-btn" href="#contact">Get in touch <ArrowUpRight size={17}/></a><a className="outline-btn" href="/resume.pdf" download>Download resume <Download size={16}/></a></div>
          <div className="socials"><a href="mailto:dhiyaneswaranv1@gmail.com" aria-label="Email"><Mail/></a><a href="tel:6374576277" aria-label="Phone"><Phone/></a><span className="social-note">Chennai, India</span></div>
        </div>
        <div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="profile-card"><div className="terminal-top"><span></span><span></span><span></span><small>profile.js</small></div><div className="code-lines"><p><b>const</b> developer = {'{'}</p><p className="indent">name: <em>'Dhiyaneswaran'</em>,</p><p className="indent">role: <em>'Full Stack Developer'</em>,</p><p className="indent">focus: [</p><p className="indent2"><em>'Web Development'</em>,</p><p className="indent2"><em>'Data Analytics'</em></p><p className="indent">],</p><p className="indent">location: <em>'Chennai, IN'</em></p><p>{'}'};</p><div className="terminal-cursor"></div></div><div className="card-bottom"><span><Code2 size={15}/> BUILD</span><span><BarChart3 size={15}/> ANALYZE</span><span><Database size={15}/> LEARN</span></div></div><div className="floating-tag tag-top"> <BarChart3 size={17}/> Data insights</div><div className="floating-tag tag-bottom"><Code2 size={17}/> Creative code</div></div>
        <a className="scroll-hint" href="#about"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
      </section>
      <section className="section content-section" id="about"><div className="section-label">01 / ABOUT ME</div><div className="section-grid"><div><h3>Curious mind.<br/><span>Practical builder.</span></h3></div><div><p className="large-copy">I am a Computer Science and Engineering graduate from Mahendra College of Engineering (2021–2025).</p><p className="body-copy">My experience spans tele-sales and customer relationship management, alongside hands-on training in data analytics, full stack development, and cybersecurity. I value clear communication, continuous learning, and delivering work that solves real problems.</p><div className="mini-stats"><div><strong>2</strong><span>Professional roles</span></div><div><strong>2</strong><span>Internship experiences</span></div><div><strong>2025</strong><span>Engineering graduate</span></div></div></div></div></section>
      <section className="section content-section" id="experience"><div className="section-label">02 / EXPERIENCE</div><h3>Where I've <span>worked</span></h3><div className="timeline">{experience.map((job) => <article className="timeline-item" key={job.org}><div className="timeline-icon"><job.icon size={20}/></div><div className="timeline-content"><div className="date">{job.date}</div><h4>{job.role}</h4><div className="organization">{job.org}</div><ul>{job.points.map(p => <li key={p}>{p}</li>)}</ul></div></article>)}</div></section>
      <section className="section content-section" id="internships"><div className="section-label">03 / INTERNSHIPS</div><h3>Learning by <span>doing</span></h3><div className="intern-grid">{internships.map(item => <article className="intern-card" key={item.org}><div className="intern-head"><div className="skill-icon"><item.icon size={21}/></div><span className="date">{item.date}</span></div><h4>{item.role}</h4><div className="organization">{item.org}</div><p>{item.detail}</p></article>)}</div></section>
      <section className="section content-section" id="skills"><div className="section-label">04 / SKILLS & ABILITIES</div><h3>Tools I work <span>with</span></h3><p className="body-copy section-intro">A growing toolkit across data, development, and professional collaboration.</p><div className="skills-grid">{skills.map(([name, category]) => <div className="skill-pill" key={name}><span className="skill-dot"></span><div><strong>{name}</strong><small>{category}</small></div></div>)}</div><div className="soft-skills"><span>Effective Communication</span><span>Customer Relationship Management</span><span>Lead Generation</span><span>Problem-Solving</span><span>Critical Thinking</span><span>Time Management</span><span>Teamwork & Adaptability</span><span>Target Achievement</span><span>Quick Learning</span><span>Decision-Making</span></div></section>
      <section className="section content-section education-section" id="education"><div className="section-label">05 / EDUCATION</div><h3>My <span>education</span></h3><div className="education-card"><div className="education-year">2021 — 2025</div><div><h4>B.E. Computer Science and Engineering</h4><p>Mahendra College of Engineering</p></div><div className="edu-symbol">B.E.</div></div></section>
      <section className="section contact-section" id="contact"><div className="section-label">06 / CONTACT</div><div className="contact-inner"><div><h3>Have a role or project<br/>in <span>mind?</span></h3><p className="body-copy">I'd be happy to connect and discuss opportunities to learn, contribute, and grow.</p></div><div className="contact-links"><a href="mailto:dhiyaneswaranv1@gmail.com"><Mail/><span><small>EMAIL ME</small>dhiyaneswaranv1@gmail.com</span><ArrowUpRight/></a><a href="tel:6374576277"><Phone/><span><small>CALL ME</small>6374576277</span><ArrowUpRight/></a></div></div></section>
    </main>
    <footer><a className="brand" href="#home"><span className="brand-mark">D<span>.</span></span><span>Dhiyaneswaran<span className="muted">.dev</span></span></a><span>Designed & built with care · © {new Date().getFullYear()} Dhiyaneswaran V</span><a href="#home" className="back-top">Back to top ↑</a></footer>
  </div>
}
createRoot(document.getElementById('root')).render(<App />);
