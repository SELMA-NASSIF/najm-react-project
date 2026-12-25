import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Braces,
  Code2,
  ExternalLink,
  FileCode2,
  GraduationCap,
  Mail,
  Menu,
  Moon,
  PanelsTopLeft,
  Phone,
  Send,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import './App.css'

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
]

const skills = [
  {
    name: 'HTML5',
    detail: 'Semantic, accessible foundations',
    icon: FileCode2,
    number: '01',
  },
  {
    name: 'CSS3',
    detail: 'Responsive layouts & visual polish',
    icon: PanelsTopLeft,
    number: '02',
  },
  {
    name: 'JavaScript',
    detail: 'Thoughtful, interactive experiences',
    icon: Braces,
    number: '03',
  },
  {
    name: 'React',
    detail: 'Reusable, component-driven UI',
    icon: Atom,
    number: '04',
  },
]

const projects = [
  {
    id: 'forma',
    category: 'Creative studio · Interface study',
    title: 'Forma Studio',
    description:
      'A considered landing page for a design studio, pairing expressive type with a calm, editorial layout.',
    technologies: ['React', 'CSS', 'Responsive design'],
    accent: 'lavender',
    previewLabel: 'Independent creative studio',
    previewTitle: 'Ideas, shaped with intention.',
    previewCopy: 'A little more thoughtful. A lot more human.',
  },
  {
    id: 'northstar',
    category: 'Analytics · Dashboard concept',
    title: 'Northstar',
    description:
      'A clear, friendly dashboard concept that turns busy metrics into a more approachable daily overview.',
    technologies: ['React', 'JavaScript', 'CSS'],
    accent: 'blue',
    previewLabel: 'Your week at a glance',
    previewTitle: 'Good morning, Alex',
    previewCopy: 'A little progress, every day.',
  },
  {
    id: 'verdant',
    category: 'E-commerce · UI concept',
    title: 'Verdant Living',
    description:
      'A warm shopping experience for plant lovers, designed to make browsing feel simple and unhurried.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    accent: 'green',
    previewLabel: 'A home that grows',
    previewTitle: 'Bring a little nature in.',
    previewCopy: 'Find the right green for your space.',
  },
]

const journey = [
  {
    number: '01',
    title: 'Building the foundations',
    text: 'Learning semantic HTML and accessible page structure, one thoughtful detail at a time.',
    tags: ['HTML5', 'Accessibility'],
  },
  {
    number: '02',
    title: 'Finding my visual voice',
    text: 'Exploring responsive CSS, layout systems, typography, and the details that make a page feel considered.',
    tags: ['CSS3', 'Responsive UI'],
  },
  {
    number: '03',
    title: 'Making things interactive',
    text: 'Bringing ideas to life with JavaScript, and building a stronger understanding of the web.',
    tags: ['JavaScript', 'Web'],
  },
  {
    number: '04',
    title: 'Growing with React',
    text: 'Creating reusable interfaces, learning by making, and getting a little better with every project.',
    tags: ['React', 'Always learning'],
  },
]

const copyrightYear = new Date().getFullYear()

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <motion.div
      className={`section-heading${light ? ' section-heading-light' : ''}`}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <span className="eyebrow"><span />{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  )
}

function ProjectPreview({ project }) {
  return (
    <div className={`project-visual project-visual-${project.accent}`}>
      <div className="preview-topbar">
        <span className="preview-brand">{project.title.split(' ')[0]}<i>.</i></span>
        <span className="preview-menu"><i /><i /><i /></span>
      </div>
      <div className="preview-content">
        <span className="preview-kicker">{project.previewLabel}</span>
        <strong>{project.previewTitle}</strong>
        <span className="preview-copy">{project.previewCopy}</span>
        <span className="preview-button">Explore <ArrowUpRight size={12} /></span>
      </div>
      <span className="preview-decoration preview-decoration-one" />
      <span className="preview-decoration preview-decoration-two" />
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('salma-theme') || 'dark'
    } catch {
      return 'dark'
    }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('salma-theme', theme)
    } catch {
      // Theme still works for this visit when browser storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    if (!activeProject) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') setActiveProject(null)
    }

    document.body.classList.add('modal-open')
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeProject])

  function handleContactSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const message = String(formData.get('message') || '').trim()
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`)

    setFormStatus('Your email app should open with your message ready to send.')
    window.location.href = `mailto:nsfselma@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Salma Nassif, home">
          <span className="wordmark-icon">S<span>.</span></span>
          <span className="wordmark-name">salma nassif<small>WEB DEVELOPER IN THE MAKING</small></span>
        </a>

        <nav className={`main-nav${menuOpen ? ' main-nav-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav-contact-mobile" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="button button-small button-outline header-contact" href="#contact">
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-copy">
            <motion.div
              className="availability"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
            >
              <span className="availability-dot" /> OPEN TO NEW OPPORTUNITIES
            </motion.div>
            <motion.p
              className="hero-intro"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
            >
              Hello, I&apos;m Salma Nassif
            </motion.p>
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12, delayChildren: 0.28 } },
              }}
            >
              <motion.span variants={reveal}>The web,</motion.span>
              <motion.span variants={reveal}>with a little</motion.span>
              <motion.span className="hero-accent" variants={reveal}>
                more wonder<span className="hero-period">.</span>
              </motion.span>
            </motion.h1>
            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.72 }}
            >
              Future web developer learning to turn thoughtful ideas into
              beautiful, human-friendly digital experiences.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.82 }}
            >
              <a className="button button-primary" href="#work">
                Explore my work <ArrowUpRight size={16} />
              </a>
              <a className="text-link" href="#about">
                A little about me <ArrowDownRight size={16} />
              </a>
            </motion.div>
            <motion.div
              className="hero-footnote"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.15 }}
            >
              <span className="hero-footnote-line" />
              <span>Curiosity first. Good code always.</span>
            </motion.div>
          </div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.94, x: 18 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Abstract illustration of a creative web workspace"
            role="img"
          >
            <div className="art-orbit art-orbit-one" />
            <div className="art-orbit art-orbit-two" />
            <motion.div
              className="art-spark art-spark-one"
              animate={{ y: [0, -9, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            ><Sparkles size={17} /></motion.div>
            <motion.div
              className="art-spark art-spark-two"
              animate={{ y: [0, 8, 0], rotate: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            ><span /></motion.div>
            <div className="art-card art-card-back">
              <div className="mini-window-bar"><i /><i /><i /><span>little details matter</span></div>
              <div className="mini-code">
                <span><b>01</b> <i>&lt;section</i> <em>class</em>=<strong>&quot;hello&quot;</strong><i>&gt;</i></span>
                <span><b>02</b> &nbsp; thoughtful things</span>
                <span><b>03</b> <i>&lt;/section&gt;</i></span>
              </div>
            </div>
            <div className="art-card art-card-front">
              <div className="art-card-meta">
                <span>CREATIVE SPACE</span><span className="art-card-status"><i /> IN PROGRESS</span>
              </div>
              <div className="art-monogram">s<span>.</span></div>
              <div className="art-card-caption">
                <span>Curiosity, meet creativity.</span><ArrowUpRight size={15} />
              </div>
              <div className="art-card-lines"><i /><i /><i /></div>
              <div className="art-orb"><span /></div>
            </div>
            <div className="art-note"><span>MADE WITH</span><strong>care & curiosity</strong></div>
          </motion.div>

          <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
            <span>SCROLL TO EXPLORE</span><ArrowDown size={14} />
          </a>
          <div className="hero-index"><span>01</span> / 06</div>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <SectionHeading eyebrow="A LITTLE INTRO" title={<>Curious by nature.<br /><span>Creative by choice.</span></>} />
          <motion.div
            className="about-content"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="about-mark" aria-hidden="true">S<span>.</span></div>
            <div className="about-copy">
              <p className="about-lead">
                I&apos;m Salma, an aspiring web developer who loves the space
                where creativity meets technology.
              </p>
              <p>
                I&apos;m building my skills one project at a time — exploring
                front-end development, learning how the web works, and finding
                new ways to make digital experiences feel clear, useful, and
                genuinely enjoyable.
              </p>
              <p>
                There&apos;s always more to discover, and that&apos;s my favourite
                part. I bring curiosity, care, and a fresh perspective to
                everything I make.
              </p>
              <a className="text-link about-link" href="#contact">
                Have something in mind? <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="about-note">
              <span className="about-note-icon"><Sparkles size={16} /></span>
              <span>Always learning.<br /><strong>Always making.</strong></span>
            </div>
          </motion.div>
        </section>

        <section className="skills section-wrap section-pad" id="skills">
          <SectionHeading
            eyebrow="MY TOOLKIT"
            title={<>Learning the craft,<br /><span>one line at a time.</span></>}
            copy="The foundations I’m growing with — and the tools I use to turn ideas into interfaces."
          />
          <div className="skills-grid">
            {skills.map((skill, index) => {
              const Icon = skill.icon
              return (
                <motion.article
                  className="skill-card"
                  key={skill.name}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.09 }}
                  whileHover={{ y: -7, transition: { duration: 0.22 } }}
                >
                  <div className="skill-card-top">
                    <span className="skill-number">{skill.number}</span>
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3>{skill.name}</h3>
                    <p>{skill.detail}</p>
                  </div>
                  <span className="skill-card-arrow"><ArrowUpRight size={16} /></span>
                </motion.article>
              )
            })}
          </div>
          <motion.div
            className="skills-note"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="skills-note-icon"><Code2 size={16} /></span>
            <p>Early in the journey, enthusiastic about the whole process.</p>
            <span className="skills-note-line" />
            <span className="skills-note-small">MORE TO COME</span>
          </motion.div>
        </section>

        <section className="work section-wrap section-pad" id="work">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title={<>Small ideas.<br /><span>Made with intention.</span></>}
            copy="A collection of self-initiated interface studies, made to learn, experiment, and enjoy the process."
          />
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.id}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.18 }}
                transition={{ delay: index * 0.1 }}
              >
                <button
                  className="project-preview-button"
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Open ${project.title} live concept preview`}
                >
                  <ProjectPreview project={project} />
                  <span className="project-view"><ExternalLink size={15} /></span>
                </button>
                <div className="project-info">
                  <div className="project-meta">{project.category}<span>0{index + 1}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                  <div className="project-links">
                    <button className="project-action" type="button" onClick={() => setActiveProject(project)}>
                      Live preview <ArrowUpRight size={15} />
                    </button>
                    <a
                      className="project-action project-github"
                      href={`https://github.com/search?q=${encodeURIComponent(`Salma Nassif ${project.title}`)}&type=repositories`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Search GitHub for ${project.title}`}
                    >
                      <Code2 size={15} /> GitHub <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          <motion.p
            className="projects-footnote"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            These are concept studies created as part of my learning journey.
          </motion.p>
        </section>

        <section className="journey section-wrap section-pad" id="journey">
          <SectionHeading
            eyebrow="THE JOURNEY SO FAR"
            title={<>Every expert starts<br /><span>with a first line.</span></>}
            copy="I’m building a strong foundation in web development and enjoying every step along the way."
          />
          <div className="journey-layout">
            <div className="journey-intro">
              <div className="journey-icon"><GraduationCap size={23} strokeWidth={1.5} /></div>
              <span className="journey-label">CURRENTLY EXPLORING</span>
              <h3>Front-end<br />development</h3>
              <p>Independent learning, hands-on practice, and plenty of curiosity.</p>
              <div className="journey-status"><span /> On my way</div>
            </div>
            <div className="journey-steps">
              {journey.map((step) => (
                <motion.article
                  className="journey-step"
                  key={step.number}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                >
                  <span className="journey-step-number">{step.number}</span>
                  <div className="journey-step-content">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    <div className="journey-tags">
                      {step.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </div>
                  <ArrowUpRight className="journey-step-arrow" size={16} />
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section-wrap section-pad" id="contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-layout">
            <motion.div
              className="contact-copy"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <span className="eyebrow eyebrow-on-dark"><span /> YOUR NEXT IDEA</span>
              <h2>Let&apos;s make<br />something <span>meaningful.</span></h2>
              <p>
                A project, a question, or just a friendly hello — I&apos;d love
                to hear from you.
              </p>
              <div className="contact-details">
                <a href="mailto:nsfselma@gmail.com"><span><Mail size={16} /></span>nsfselma@gmail.com<ArrowUpRight size={14} /></a>
                <a href="tel:0782798172"><span><Phone size={16} /></span>0782798172<ArrowUpRight size={14} /></a>
              </div>
              <a
                className="linkedin-link"
                href="https://www.linkedin.com/in/salma-nassif"
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={15} /> Find me on LinkedIn <ArrowUpRight size={14} />
              </a>
            </motion.div>
            <motion.form
              className="contact-form"
              onSubmit={handleContactSubmit}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="form-heading">
                <span>DROP ME A NOTE</span>
                <span className="form-heading-mark"><Sparkles size={16} /></span>
              </div>
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" placeholder="How should I address you?" autoComplete="name" required />
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
              <label htmlFor="contact-message">Your message</label>
              <textarea id="contact-message" name="message" rows="3" placeholder="Tell me a little about it..." required />
              <button className="button button-primary form-submit" type="submit">
                Open email to send <Send size={15} />
              </button>
              <p className="form-note" aria-live="polite">
                {formStatus || 'This opens your email app with your message ready to send.'}
              </p>
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="footer-brand" href="#home">
          <span className="footer-monogram">S<span>.</span></span>
          <span>Made with care & curiosity.</span>
        </a>
        <span className="footer-copy">© {copyrightYear} Salma Nassif</span>
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/salma-nassif" target="_blank" rel="noreferrer" aria-label="Salma on LinkedIn"><ExternalLink size={16} /></a>
          <a href="mailto:nsfselma@gmail.com" aria-label="Email Salma"><Mail size={16} /></a>
          <a href="tel:0782798172" aria-label="Call Salma"><Phone size={15} /></a>
          <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={13} /></a>
        </div>
      </footer>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActiveProject(null)
            }}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <button className="modal-close" type="button" onClick={() => setActiveProject(null)} aria-label="Close preview">
                <X size={19} />
              </button>
              <span className="modal-eyebrow"><span /> LIVE CONCEPT PREVIEW</span>
              <h2 id="modal-title">{activeProject.title}</h2>
              <p>{activeProject.description}</p>
              <ProjectPreview project={activeProject} />
              <div className="modal-footer">
                <span>Self-initiated interface study</span>
                <a href="#contact" onClick={() => setActiveProject(null)}>Ask me about it <ArrowRight size={14} /></a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
