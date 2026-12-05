import { useState, useEffect } from 'react'
import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiBootstrap, SiChartdotjs,
  SiNodedotjs, SiExpress, SiJsonwebtokens, SiPassport,
  SiMongodb, SiMongoose, SiPostgresql, SiMysql, SiSupabase,
  SiGit, SiGithub, SiPostman, SiVite, SiVercel, SiCloudinary,
  SiShopify, SiWordpress,
} from 'react-icons/si'
import { FaGithub, FaLinkedinIn, FaGraduationCap, FaSchool, FaExternalLinkAlt, FaFileAlt } from 'react-icons/fa'
import { MdOutlineEmail } from 'react-icons/md'
import { TbApi, TbWebhook } from 'react-icons/tb'
import './App.css'

// ─── DATA ────────────────────────────────────────────────────────────────────

const personal = {
  name: 'Brunda D R',
  role: 'Full Stack Developer',
  bio: "From a blank code editor to a live product — that's where I thrive. I build end-to-end web experiences with a designer's eye and an engineer's mind.",
  email: 'brundadr315@gmail.com',
  github: 'https://github.com/BrundaRachutaiah',
  linkedin: 'https://www.linkedin.com/in/brunda-dr-106910249/',
  resume: '/Brunda-D-R-Resume.pdf',
  college: 'Sri Siddhartha Institute Of Technology',
  degree: 'B.E. in Electronics and Communication',
  gradYear: '2024',
}

// Names follow each tool's official spelling
const skillGroups = [
  {
    title: 'Frontend',
    items: [
      { name: 'HTML5', Icon: SiHtml5 },
      { name: 'CSS3', Icon: SiCss },
      { name: 'JavaScript', Icon: SiJavascript },
      { name: 'React.js', Icon: SiReact },
      { name: 'Bootstrap', Icon: SiBootstrap },
      { name: 'Chart.js', Icon: SiChartdotjs },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js', Icon: SiNodedotjs },
      { name: 'Express.js', Icon: SiExpress },
      { name: 'REST APIs', Icon: TbApi },
      { name: 'JWT', Icon: SiJsonwebtokens },
      { name: 'Passport.js', Icon: SiPassport },
    ],
  },
  {
    title: 'Database',
    items: [
      { name: 'MongoDB', Icon: SiMongodb },
      { name: 'Mongoose', Icon: SiMongoose },
      { name: 'PostgreSQL', Icon: SiPostgresql },
      { name: 'SQL', Icon: SiMysql },
      { name: 'Supabase', Icon: SiSupabase },
    ],
  },
  {
    title: 'Tools & Platforms',
    items: [
      { name: 'Git', Icon: SiGit },
      { name: 'GitHub', Icon: SiGithub },
      { name: 'Postman', Icon: SiPostman },
      { name: 'Vite', Icon: SiVite },
      { name: 'Vercel', Icon: SiVercel },
      { name: 'Cloudinary', Icon: SiCloudinary },
      { name: 'n8n', Icon: TbWebhook },
    ],
  },
  {
    title: 'CMS',
    items: [
      { name: 'Shopify (Liquid)', Icon: SiShopify },
      { name: 'WordPress', Icon: SiWordpress },
    ],
  },
]

const companyProjects = [
  {
    id: 'c1',
    company: 'Team Successo Software Pvt. Ltd.',
    role: 'Developer',
    duration: 'Dec 2025 – Feb 2026',
    name: 'Nitro — Review & Purchase Platform',
    description: 'Built an internal review and purchase management platform from scratch. Developed a responsive UI with React and Bootstrap, designed and integrated RESTful APIs using Node.js and Express.js, and used Supabase as the backend database for real-time data handling and authentication.',
    tech: ['React.js', 'JavaScript', 'Bootstrap', 'Node.js', 'Express.js', 'Supabase', 'REST APIs'],
  },
]

// image: put a screenshot of the app's frontend in /public/projects/
// live:  leave '' to hide the Live button until the app is deployed
const personalProjects = [
  {
    id: 'p1',
    name: 'KaviosPix',
    tagline: 'Photo Album Platform',
    description: 'A photo album app with Google OAuth login, Cloudinary image uploads, album sharing with other users, favourites and image comments — secured with JWT and owner-based access control.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Passport.js', 'Cloudinary'],
    image: '/projects/kaviospix.png',
    github: 'https://github.com/BrundaRachutaiah/kaviospix-frontend',
    githubBackend: 'https://github.com/BrundaRachutaiah/kaviospix-backend',
    live: 'https://kaviospix-frontend-fawn.vercel.app',
  },
  {
    id: 'p2',
    name: 'Workasana',
    tagline: 'Task & Project Management',
    description: 'A task management app with teams, projects and tagged tasks. Track task status and owners, filter by project or team, and view progress reports built with Chart.js — behind JWT-protected routes.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Chart.js', 'JWT'],
    image: '/projects/workasana.png',
    github: 'https://github.com/BrundaRachutaiah/workasana-frontend',
    githubBackend: 'https://github.com/BrundaRachutaiah/workasana-backend',
    live: 'https://workasana-frontend-six.vercel.app',
  },
  {
    id: 'p3',
    name: 'Anvaya CRM',
    tagline: 'CRM Dashboard',
    description: 'A CRM system for managing leads, sales agents, and analytics. Features full lead lifecycle tracking, comment threads per lead, and analytics with Chart.js — pipeline pie charts and closed-by-agent bar charts.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Chart.js'],
    image: '/projects/anvaya-crm.png',
    github: 'https://github.com/BrundaRachutaiah/CRM-frontend',
    githubBackend: 'https://github.com/BrundaRachutaiah/CRM-backend',
    live: 'https://crm-frontend-ashy-two.vercel.app',
  },
  {
    id: 'p4',
    name: 'ShopEase',
    tagline: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with JWT authentication, session-based cart & wishlist, product filtering with URL sync, checkout with address management, and order history with verified purchase reviews.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap', 'JWT'],
    image: '/projects/shopease.png',
    github: 'https://github.com/BrundaRachutaiah/ecommerce-frontend',
    githubBackend: 'https://github.com/BrundaRachutaiah/backend-e-commerce',
    live: 'https://ecommerce-frontend-phi-pink.vercel.app',
  },
]

// Free key from https://web3forms.com — set VITE_WEB3FORMS_KEY in .env and in Vercel
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const links = ['About', 'Skills', 'Projects', 'Education', 'Contact']

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <a href="#about" className="navbar__logo">Brunda D R</a>

      <button
        className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span/><span/><span/>
      </button>

      {menuOpen && <div className="navbar__overlay" onClick={() => setMenuOpen(false)} />}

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
        <li>
          <a href={personal.resume} target="_blank" rel="noreferrer" className="navbar__resume"
            onClick={() => setMenuOpen(false)}>
            Resume
          </a>
        </li>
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
            <span className="hero__eyebrow-text">Portfolio</span>
          </div>

          <h1 className="hero__name">Brunda D R</h1>

          <p className="hero__role">Full Stack Developer</p>
          <p className="hero__bio">{personal.bio}</p>

          <div className="hero__cta">
            <a href="#projects" className="btn btn--primary">View My Work</a>
            <a href={personal.resume} target="_blank" rel="noreferrer" className="btn btn--outline">
              <FaFileAlt /> View Resume
            </a>
          </div>

          <div className="hero__socials">
            <a href={personal.github} target="_blank" rel="noreferrer"
              className="hero__social-link" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer"
              className="hero__social-link" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href={`mailto:${personal.email}`}
              className="hero__social-link" aria-label="Email">
              <MdOutlineEmail />
            </a>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="hero__visual">
          <div className="hero__avatar-blob2" />
          <div className="hero__avatar-shape">
            <span className="hero__avatar-initials">BD</span>
          </div>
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
      { threshold: 0.1 }
    )
    const el = document.getElementById('skills')
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section__header">
          <span className="section__label">what i know</span>
          <h2 className="section__title">Skills & <span className="italic">Technologies</span></h2>
        </div>

        <div className="skills__groups">
          {skillGroups.map((group, gi) => (
            <div
              key={group.title}
              className={`skill-group ${visible ? 'skill-group--visible' : ''}`}
              style={{ transitionDelay: `${gi * 0.08}s` }}
            >
              <h3 className="skill-group__title">{group.title}</h3>
              <div className="skill-group__items">
                {group.items.map(({ name, Icon }) => (
                  <span key={name} className="skill-chip">
                    <Icon className="skill-chip__icon" aria-hidden="true" />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
function ProjectImage({ proj }) {
  const [failed, setFailed] = useState(false)
  if (failed || !proj.image) {
    return (
      <div className="project-card__placeholder">
        <span>{proj.name}</span>
      </div>
    )
  }
  return (
    <img
      src={proj.image}
      alt={`${proj.name} screenshot`}
      className="project-card__img"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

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
            <article
              key={proj.id}
              className="project-card"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="project-card__media">
                <ProjectImage proj={proj} />
              </div>
              <div className="project-card__body">
                <h3 className="project-card__name">{proj.name}</h3>
                <p className="project-card__tagline">{proj.tagline}</p>
                <p className="project-card__desc">{proj.description}</p>
                <div className="project-card__tech">
                  {proj.tech.map(t => <span key={t} className="project-card__tag">{t}</span>)}
                </div>
                <div className="project-card__actions">
                  <a href={proj.github} target="_blank" rel="noreferrer" className="project-btn">
                    <FaGithub /> Frontend
                  </a>
                  {proj.githubBackend && (
                    <a href={proj.githubBackend} target="_blank" rel="noreferrer" className="project-btn">
                      <FaGithub /> Backend
                    </a>
                  )}
                  {proj.live && (
                    <a href={proj.live} target="_blank" rel="noreferrer" className="project-btn project-btn--live">
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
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
      <div className="container">
        <div className="section__header">
          <span className="section__label">where i learned</span>
          <h2 className="section__title">My <span className="italic">Education</span></h2>
        </div>

        <div className="education__timeline">
          <div className="edu-card">
            <div className="edu-card__dot" />
            <div className="edu-card__content">
              <div className="edu-card__icon"><FaGraduationCap /></div>
              <div className="edu-card__info">
                <span className="edu-card__year">{personal.gradYear}</span>
                <h3 className="edu-card__degree">{personal.degree}</h3>
                <p className="edu-card__college">{personal.college}, Tumakuru</p>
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
              <div className="edu-card__icon"><FaSchool /></div>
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
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!WEB3FORMS_KEY) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio message from ${form.name}`,
          from_name: 'Brunda Portfolio',
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
    }
  }

  const details = [
    { Icon: MdOutlineEmail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
    { Icon: FaGithub, label: 'GitHub', value: 'github.com/BrundaRachutaiah', href: personal.github },
    { Icon: FaLinkedinIn, label: 'LinkedIn', value: 'linkedin.com/in/brunda-dr-106910249', href: personal.linkedin },
  ]

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section__header">
          <span className="section__label">let's connect</span>
          <h2 className="section__title">Get In <span className="italic">Touch</span></h2>
        </div>

        <div className="contact__wrap">
          <div className="contact__info">
            <p className="contact__tagline">
              Looking for a dedicated developer to join your team?
              Interested in working together on real-world projects?
              Feel free to reach out — my inbox is always open.
            </p>

            <div className="contact__details">
              {details.map(({ Icon, label, value, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="contact__item">
                  <span className="contact__item-icon"><Icon /></span>
                  <div className="contact__item-text">
                    <span className="contact__item-label">{label}</span>
                    <span className="contact__item-value">{value}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            {status === 'sent' && (
              <div className="contact__success" role="status">✓ Message sent! I'll get back to you soon.</div>
            )}
            {status === 'error' && (
              <div className="contact__error" role="alert">
                Sorry, the message couldn't be sent. Please email me directly at{' '}
                <a href={`mailto:${personal.email}`}>{personal.email}</a>.
              </div>
            )}
            {[
              { id: 'name', label: 'Your Name', type: 'text', placeholder: 'Jane Doe', key: 'name' },
              { id: 'email', label: 'Your Email', type: 'email', placeholder: 'jane@example.com', key: 'email' },
            ].map(field => (
              <div key={field.id} className="form__group">
                <label htmlFor={field.id}>{field.label}</label>
                <input
                  id={field.id}
                  name={field.key}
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
                name="message"
                rows="5"
                placeholder="Tell me about your project or idea..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn--light btn--full" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Message →'}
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
      <p>Designed & Developed by <strong>Brunda D R</strong></p>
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
