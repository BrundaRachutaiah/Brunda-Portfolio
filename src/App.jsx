import { useState, useEffect } from 'react'
import './App.css'

// ─── DATA ────────────────────────────────────────────────────────────────────

const personal = {
  name: 'Brunda D R',
  role: 'Full Stack Developer',
  bio: "From a blank code editor to a live product — that's where I thrive. I build end-to-end web experiences with a designer's eye and an engineer's mind.",
  email: 'brundadr315@gmail.com',
  github: 'https://github.com/BrundaRachutaiah',
  linkedin: 'https://www.linkedin.com/in/brunda-dr-106910249/',
  college: 'Sri Siddhartha Institute Of Technology',
  degree: 'B.E. in Electronics and Communications',
  gradYear: '2024',
}

const skills = [
  { name: 'React', icon: '⚛️', level: 90 },
  { name: 'JavaScript', icon: '🟨', level: 88 },
  { name: 'Node.js', icon: '🟢', level: 85 },
  { name: 'Express', icon: '🚂', level: 83 },
  { name: 'MongoDB', icon: '🍃', level: 80 },
  { name: 'SQL', icon: '🗄️', level: 75 },
  { name: 'PostgreSQL', icon: '🐘', level: 72 },
  { name: 'HTML & CSS', icon: '🎨', level: 92 },
  { name: 'Vite', icon: '⚡', level: 85 },
  { name: 'REST APIs', icon: '🔗', level: 88 },
  { name: 'Git & GitHub', icon: '🐙', level: 85 },
  { name: 'Postman', icon: '📮', level: 80 },
  { name: 'n8n', icon: '🔄', level: 70 },
]

const companyProjects = [
  {
    id: 'c1',
    company: 'Team Successo Software Pvt. Ltd.',
    role: 'Developer',
    duration: 'Dec 2025 – Feb 2026',
    name: 'Nitro — Review & Purchase Platform',
    description: 'Built an internal review and purchase management platform from scratch. Developed a responsive UI with React and Bootstrap, designed and integrated RESTful APIs using Node.js and Express.js, and used Supabase as the backend database for real-time data handling and authentication.',
    tech: ['React', 'JavaScript', 'Bootstrap', 'Node.js', 'Express.js', 'Supabase', 'REST APIs'],
  },
]

const personalProjects = [
  {
    id: 'p1',
    name: 'ShopEase',
    tagline: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with JWT authentication, session-based cart & wishlist, product filtering with URL sync, checkout with address management, and order history with verified purchase reviews.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    emoji: '🛒',
  },
  {
    id: 'p2',
    name: 'Anvaya CRM',
    tagline: 'CRM Dashboard',
    description: 'A CRM system for managing leads, sales agents, and analytics. Features full lead lifecycle tracking, comment threads per lead, and analytics with Chart.js — pipeline pie charts and closed-by-agent bar charts.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Chart.js'],
    emoji: '📊',
  },
  {
    id: 'p3',
    name: 'Meetup Events',
    tagline: 'Event Management App',
    description: 'A session-based event management app with real-time search & filtering, event creation with dynamic speaker forms, online/offline event types, and full CRUD operations via a RESTful API.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Vite'],
    emoji: '🎪',
  },
  {
    id: 'p4',
    name: 'Breast Cancer Detector',
    tagline: 'Deep Learning & Healthcare',
    description: 'A deep learning model trained on breast cancer tumor data from Excel datasets to predict whether a tumor is cancerous or non-cancerous. The model analyzes key tumor attributes and provides an accurate classification result to assist in early cancer detection.',
    tech: ['Python', 'Deep Learning', 'Pandas', 'NumPy', 'Scikit-learn'],
    emoji: '🧬',
  },
  {
    id: 'p5',
    name: 'Mental Health AI Chatbot',
    tagline: 'AI Chatbot & WhatsApp Integration',
    description: 'An AI-powered mental health chatbot built using Dialogflow for natural conversation handling. Integrated with WhatsApp to make it easily accessible for users. The chatbot provides supportive responses, mental health tips, and guides users through emotional check-ins in real time.',
    tech: ['Dialogflow', 'WhatsApp Integration', 'NLP', 'Node.js'],
    emoji: '🧠',
  },
]

// ─── GITHUB SVG ──────────────────────────────────────────────────────────────
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['About', 'Skills', 'Projects', 'Education', 'Contact']

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <a href="#about" className="navbar__logo">Brunda D R</a>

      <button className="navbar__burger" onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu">
        <span/><span/><span/>
      </button>

      <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
        {links.map(link => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className={active === link.toLowerCase() ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="about" className="hero">
      <div className="hero__blob hero__blob--tl" />
      <div className="hero__blob hero__blob--tr" />
      <div className="hero__blob hero__blob--bl" />
      <div className="hero__blob hero__blob--br" />

      <div className="hero__content">
        {/* LEFT TEXT */}
        <div className="hero__text">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-line" />
            <span className="hero__eyebrow-text">Portfolio 2025</span>
          </div>

          <h1 className="hero__name">
            Brunda D R
          </h1>

          <p className="hero__role">Full Stack Developer</p>
          <p className="hero__bio">{personal.bio}</p>

          <div className="hero__cta">
            <a href="#projects" className="btn btn--primary">View My Work</a>
            <a href="#contact" className="btn btn--outline">Let's Talk</a>
          </div>

          <div className="hero__socials">
            <a href={personal.linkedin} target="_blank" rel="noreferrer"
              className="hero__social-link" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href={`mailto:${personal.email}`}
              className="hero__social-link" aria-label="Email">
              ✉
            </a>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="hero__visual">
          <div className="hero__avatar-blob2" />
          <div className="hero__avatar-shape">👩‍💻</div>
          <div className="hero__avatar-badge">
            <strong>5+</strong>
            Projects<br />Shipped
          </div>
        </div>
      </div>

      <div className="hero__scroll">
        <span className="hero__scroll-dot" />
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}

// ─── SKILLS ───────────────────────────────────────────────────────────────────
function Skills() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    const el = document.getElementById('skills')
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="skills">
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="section__header">
          <span className="section__label">what i know</span>
          <h2 className="section__title">Skills & <span className="italic">Technologies</span></h2>
        </div>

        <div className="skills__grid">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className={`skill-card ${visible ? 'skill-card--visible' : ''}`}
              style={{ transitionDelay: `${i * 0.055}s` }}
            >
              <div className="skill-card__icon">{skill.icon}</div>
              <div className="skill-card__info">
                <span className="skill-card__name">{skill.name}</span>
                <div className="skill-card__bar">
                  <div
                    className="skill-card__fill"
                    style={{
                      width: visible ? `${skill.level}%` : '0%',
                      transitionDelay: `${i * 0.055 + 0.3}s`,
                    }}
                  />
                </div>
              </div>
              <span className="skill-card__level">{skill.level}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
function Projects() {
  const [tab, setTab] = useState('personal')

  return (
    <section id="projects" className="section projects">
      <div className="section__header">
        <span className="section__label">what i built</span>
        <h2 className="section__title">My <span className="italic">Projects</span></h2>
      </div>

      <div className="projects__tabs">
        <button
          className={`projects__tab ${tab === 'personal' ? 'projects__tab--active' : ''}`}
          onClick={() => setTab('personal')}
        >
          Personal Projects
        </button>
        <button
          className={`projects__tab ${tab === 'company' ? 'projects__tab--active' : ''}`}
          onClick={() => setTab('company')}
        >
          Company Work
        </button>
      </div>

      {tab === 'personal' && (
        <div className="projects__grid">
          {personalProjects.map((proj, i) => (
            <div
              key={proj.id}
              className="project-card"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="project-card__top">
                <span className="project-card__emoji">{proj.emoji}</span>
              </div>
              <h3 className="project-card__name">{proj.name}</h3>
              <p className="project-card__tagline">{proj.tagline}</p>
              <p className="project-card__desc">{proj.description}</p>
              <div className="project-card__tech">
                {proj.tech.map(t => <span key={t} className="project-card__tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'company' && (
        <div className="company-projects">
          {companyProjects.map(proj => (
            <div key={proj.id} className="company-card">
              <div className="company-card__header">
                <div>
                  <h3 className="company-card__company">{proj.company}</h3>
                  <p className="company-card__role">{proj.role} · {proj.duration}</p>
                </div>
                <span className="company-card__badge">Work</span>
              </div>
              <h4 className="company-card__name">{proj.name}</h4>
              <p className="company-card__desc">{proj.description}</p>
              <div className="project-card__tech">
                {proj.tech.map(t => <span key={t} className="project-card__tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

// ─── EDUCATION ────────────────────────────────────────────────────────────────
function Education() {
  return (
    <section id="education" className="education">
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="section__header">
          <span className="section__label">where i learned</span>
          <h2 className="section__title">My <span className="italic">Education</span></h2>
        </div>

        <div className="education__timeline">
          <div className="edu-card">
            <div className="edu-card__dot" />
            <div className="edu-card__content">
              <div className="edu-card__icon">🎓</div>
              <div className="edu-card__info">
                <span className="edu-card__year">{personal.gradYear}</span>
                <h3 className="edu-card__degree">{personal.degree}</h3>
                <p className="edu-card__college">{personal.college}, Tumkur</p>
                <p className="edu-card__desc">
                  Studied Electronics and Communication fundamentals including signals, circuits, embedded systems, networking, advanced networking, and satellite communication. Also explored Machine Learning, Deep Learning, and Web Development — building real-world full-stack and AI projects alongside.
                </p>
                <div className="edu-card__tags">
                  {['Embedded Systems', 'Networking', 'Satellite Communication', 'Machine Learning', 'Deep Learning', 'Web Development'].map(t => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="edu-card">
            <div className="edu-card__dot" />
            <div className="edu-card__content">
              <div className="edu-card__icon">🏫</div>
              <div className="edu-card__info">
                <span className="edu-card__year">2020</span>
                <h3 className="edu-card__degree">Class XII — PCMB</h3>
                <p className="edu-card__college">Sarvodaya PU College, Tumakuru</p>
                <p className="edu-card__desc">Completed Pre-University with Physics, Chemistry, Mathematics and Biology with distinction.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3500)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="contact">
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="section__header">
          <span className="section__label">let's connect</span>
          <h2 className="section__title">Get In <span className="italic">Touch</span></h2>
        </div>

        <div className="contact__wrap">
          <div className="contact__info">
            <p className="contact__tagline">
  Looking for a dedicated developer to join your team?<br />
  Interested in working together on real-world projects?<br />
  Feel free to reach out — my inbox is always open. 🤍
</p>

            <div className="contact__details">
              {[
                { icon: '📧', label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
                { icon: '🐙', label: 'GitHub', value: 'github.com/BrundaRachutaiah', href: personal.github },
                { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/brunda-dr-106910249', href: personal.linkedin },
              ].map(item => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="contact__item">
                  <span className="contact__item-icon">{item.icon}</span>
                  <div>
                    <span className="contact__item-label">{item.label}</span>
                    <span className="contact__item-value">{item.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            {sent && <div className="contact__success">✓ Message sent! I'll get back to you soon.</div>}
            {[
              { id: 'name', label: 'Your Name', type: 'text', placeholder: 'Jane Doe', key: 'name' },
              { id: 'email', label: 'Your Email', type: 'email', placeholder: 'jane@example.com', key: 'email' },
            ].map(field => (
              <div key={field.id} className="form__group">
                <label htmlFor={field.id}>{field.label}</label>
                <input
                  id={field.id}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                  required
                />
              </div>
            ))}
            <div className="form__group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows="5"
                placeholder="Tell me about your project or idea..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn--primary btn--full">
              Send Message →
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <p>Designed & Developed with 🤍 by <strong>Brunda D R</strong></p>
      <p className="footer__copy">© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  )
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    const ids = ['about', 'skills', 'projects', 'education', 'contact']
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) }),
      { threshold: 0.35 }
    )
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar active={activeSection} />
      <Hero />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </>
  )
}