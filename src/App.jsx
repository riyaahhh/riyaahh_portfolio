import { useEffect, useState } from 'react'
import './App.css'

const NAV = [
  { id: 'about', label: 'about' },
  { id: 'skills', label: 'skills' },
  { id: 'projects', label: 'projects' },
  { id: 'education', label: 'education' },
  { id: 'contact', label: 'contact' },
]

const SKILLS = [
  { group: 'languages', items: ['Python', 'Java', 'C++', 'Dart', 'SQL'] },
  { group: 'ml_analytics', items: ['Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Advanced SQL', 'Power BI', 'EDA'] },
  { group: 'frameworks', items: ['Flutter', 'Spring Boot', 'Streamlit', 'REST APIs', 'Git', 'Linux'] },
  { group: 'databases', items: ['PostgreSQL', 'Firebase', 'MySQL'] },
  { group: 'devops', items: ['Docker', 'FastAPI', 'MLflow', 'Render', 'GitHub Actions'] },
]

const PROJECTS = [
  {
    name: 'Telco Customer Churn Prediction',
    year: '2025',
    stack: ['Python', 'XGBoost', 'FastAPI', 'Docker', 'Streamlit', 'MLflow'],
    metrics: [
      { k: 'recall', v: '82%' },
      { k: 'roc_auc', v: '0.84' },
    ],
    desc: 'End-to-end ML pipeline predicting telecom churn. REST API served with FastAPI + Docker on Render, live Streamlit frontend, experiments tracked in MLflow.',
    link: 'https://github.com/riyaahhh/Churn-prediction-model',
  },
  {
    name: 'Breast Cancer Detection App',
    year: '2025',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Streamlit', 'Flutter'],
    metrics: [
      { k: 'accuracy', v: '95.83%' },
      { k: 'samples', v: '569' },
    ],
    desc: 'Random Forest classifier on the Wisconsin Breast Cancer dataset, 30 features, StandardScaler + 80/20 split. Shipped as a Flutter app for single-click tumor classification.',
    link: 'https://github.com/riyaahhh/Breast-Cancer-Prediction-App',
  },
  {
    name: 'Study Buddy — Student Collaboration Platform',
    year: '2025',
    stack: ['Flutter', 'Java', 'Spring Boot', 'PostgreSQL', 'JWT'],
    metrics: [
      { k: 'endpoints', v: '5+' },
      { k: 'tables', v: '4' },
    ],
    desc: 'Cross-platform Flutter app on a Spring Boot REST API. Normalized PostgreSQL schema for users, sessions, and resources, with JWT auth and peer-matching logic.',
    link: 'https://github.com/riyaahhh/Study-Buddy-app',
  },
  {
    name: 'Healthcare Operations Analysis',
    year: '2025',
    stack: ['SQL', 'PostgreSQL', 'Python', 'Power BI', 'Matplotlib'],
    metrics: [
      { k: 'queries', v: '10+' },
      { k: 'dashboard_pages', v: 'multi' },
    ],
    desc: 'Advanced SQL (CTEs, window functions) computing department KPIs — wait times, readmission rates, bed occupancy — surfaced in a multi-page Power BI dashboard.',
    link: 'https://github.com/riyaahhh/heathcare-analysis',
  },
  {
    name: 'Chhapo — Print Delivery Platform',
    year: 'Hackathon',
    stack: ['Flutter', 'Firebase'],
    metrics: [
      { k: 'built_in', v: '8hrs' },
      { k: 'result', v: 'Top 7' },
    ],
    desc: 'Full-stack document print delivery app with a dynamic pricing engine and Firebase auth, built end-to-end at InnovateX Hackathon — top 7 finalist out of all teams.',
    link: 'https://github.com/riyaahhh/chhaapo-app',
  },
]

const EDUCATION = [
  { org: 'Thadomal Shahani Engineering College, Mumbai', detail: 'B.E. Artificial Intelligence & Data Science — CGPA 8.79/10', period: '2024 – 2028 (expected)' },
  { org: 'Smt. Chandibai Himathmal Mansukhani College, Ulhasnagar', detail: 'H.S.C. — 88%', period: '2024' },
  { org: 'Fr. Agnel Multipurpose School and Junior College', detail: 'S.S.C. — 91%', period: '2022' },
]

function useTypewriter(text, speed = 40, startDelay = 300) {
  const [out, setOut] = useState('')
  useEffect(() => {
    let i = 0
    let timer
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i++
        setOut(text.slice(0, i))
        if (i >= text.length) clearInterval(timer)
      }, speed)
    }, startDelay)
    return () => { clearTimeout(start); clearInterval(timer) }
  }, [text, speed, startDelay])
  return out
}

function Nav() {
  return (
    <nav className="nav">
      <a className="nav-brand" href="#top">riya<span className="accent">.</span>rt</a>
      <ul className="nav-links">
        {NAV.map(n => (
          <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>
        ))}
      </ul>
      <a className="nav-cta" href="mailto:riyaratnani184@gmail.com">say hi →</a>
    </nav>
  )
}

function Hero() {
  const typed = useTypewriter('whoami', 70, 200)
  return (
    <header className="hero" id="top">
      <div className="terminal">
        <div className="terminal-bar">
          <span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" />
          <span className="terminal-title">riya@portfolio — zsh</span>
        </div>
        <div className="terminal-body">
          <p className="line"><span className="prompt">$</span> {typed}<span className="cursor">▌</span></p>
          {typed === 'whoami' && (
            <div className="reveal">
              <p className="line out">Riya Ratnani</p>
              <p className="line out dim">B.E. AI &amp; Data Science · Thadomal Shahani Engineering College</p>
              <p className="line out dim">building ML pipelines, full-stack apps, and SQL-backed analytics</p>
              <p className="line"><span className="prompt">$</span> cat status.txt</p>
              <p className="line out accent">→ open to internships in Data Analytics / ML Engineering / SDE</p>
            </div>
          )}
        </div>
      </div>
      <h1 className="hero-title">
        I build things that learn,<br />ship, and hold up under load.
      </h1>
      <p className="hero-sub">
        Second-year AI &amp; Data Science student who takes projects from raw dataset to deployed product —
        model training, REST APIs, containers, dashboards, mobile frontends, all of it.
      </p>
      <div className="hero-links">
        <a className="btn btn-primary" href="#projects">view projects</a>
        <a className="btn" href="https://github.com/riyaahhh" target="_blank" rel="noreferrer">github ↗</a>
        <a className="btn" href="https://linkedin.com/in/riya-ratnani-b45163326" target="_blank" rel="noreferrer">linkedin ↗</a>
      </div>
    </header>
  )
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section className="section" id={id}>
      <div className="section-head">
        <span className="eyebrow">// {eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  )
}

function About() {
  return (
    <Section id="about" eyebrow="01" title="about">
      <p className="about-text">
        I'm a second-year B.E. student in Artificial Intelligence &amp; Data Science at Thadomal Shahani
        Engineering College, Mumbai, currently holding a CGPA of 8.79/10. My work spans the full
        ML lifecycle — EDA, modeling, deployment, and MLOps — alongside full-stack development in
        Flutter and Spring Boot. I'm looking for internship or entry-level roles across Data Analyst,
        Business Analyst, Data Scientist, and ML/SDE paths, and I like building things end-to-end
        rather than stopping at a notebook.
      </p>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" eyebrow="02" title="skills">
      <div className="skills-grid">
        {SKILLS.map(s => (
          <div className="skill-row" key={s.group}>
            <span className="skill-group">{s.group}</span>
            <div className="skill-tags">
              {s.items.map(item => <span className="tag" key={item}>{item}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function ProjectCard({ p }) {
  return (
    <a className="project-card" href={p.link} target="_blank" rel="noreferrer">
      <div className="project-head">
        <h3>{p.name}</h3>
        <span className="project-year">{p.year}</span>
      </div>
      <p className="project-desc">{p.desc}</p>
      <div className="project-stack">
        {p.stack.map(s => <span className="chip" key={s}>{s}</span>)}
      </div>
      <div className="project-metrics">
        {p.metrics.map(m => (
          <div className="metric" key={m.k}>
            <span className="metric-v">{m.v}</span>
            <span className="metric-k">{m.k}</span>
          </div>
        ))}
        <span className="project-go">repo →</span>
      </div>
    </a>
  )
}

function Projects() {
  return (
    <Section id="projects" eyebrow="03" title="projects">
      <div className="projects-grid">
        {PROJECTS.map(p => <ProjectCard p={p} key={p.name} />)}
      </div>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" eyebrow="04" title="education + extras">
      <div className="timeline">
        {EDUCATION.map(e => (
          <div className="timeline-item" key={e.org}>
            <span className="timeline-period">{e.period}</span>
            <div>
              <p className="timeline-org">{e.org}</p>
              <p className="timeline-detail">{e.detail}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="extras">
        <div className="extra-item">
          <p className="extra-title">Operations Committee Member — GDG TSEC</p>
          <p className="timeline-detail">Coordinated 5+ technical workshops and developer events; negotiated vendor/sponsor deals within budget.</p>
        </div>
        <div className="extra-item">
          <p className="extra-title">InnovateX Hackathon — Top 7 Finalist</p>
          <p className="timeline-detail">Led app development in a team of 4, delivering a working prototype in an 8-hour sprint.</p>
        </div>
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" eyebrow="05" title="contact">
      <div className="contact-card">
        <p className="contact-text">Open to internships and entry-level roles in ML Engineering, Data Analytics, and SDE. Reach out anytime.</p>
        <div className="contact-links">
          <a href="mailto:riyaratnani184@gmail.com" className="btn btn-primary">riyaratnani184@gmail.com</a>
          <a href="https://github.com/riyaahhh" target="_blank" rel="noreferrer" className="btn">github.com/riyaahhh ↗</a>
          <a href="https://linkedin.com/in/riya-ratnani-b45163326" target="_blank" rel="noreferrer" className="btn">linkedin ↗</a>
        </div>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>built by Riya Ratnani · {new Date().getFullYear()}</p>
    </footer>
  )
}

export default function App() {
  return (
    <div className="app">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
