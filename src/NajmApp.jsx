import { useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Layers3,
  Menu,
  Sparkles,
  X,
} from 'lucide-react'
import { program } from './data/program.js'
import './NajmApp.css'

const links = [
  { label: 'Programme', href: '#programme' },
  { label: 'Projet', href: '#projet' },
  { label: 'Contact', href: '#contact' },
]
const copyrightYear = new Date().getFullYear()

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="brand" href="#accueil" aria-label="NAJM, accueil">
        <span className="brand-mark">N<span>.</span></span>
        <span className="brand-copy">NAJM<small>FORMATION WEB</small></span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={`main-nav${menuOpen ? ' main-nav-open' : ''}`} aria-label="Navigation principale">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <a className="button button-dark nav-join" href="#contact" onClick={() => setMenuOpen(false)}>
          Rejoindre <ArrowUpRight size={16} />
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero section-shell" id="accueil">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> FORMATION WEB · 2026–2027</p>
        <h1>Une semaine.<br />Un sprint.<br /><span>Un projet.</span></h1>
        <p className="hero-description">
          Apprends React en construisant quelque chose de concret. Une semaine pour
          découvrir, pratiquer et donner vie à ton premier projet web.
        </p>
        <div className="hero-actions">
          <a className="button button-green" href="#programme">
            Découvrir le programme <ArrowDownRight size={17} />
          </a>
          <a className="button button-quiet" href="#projet">
            Voir le projet React <ArrowRight size={16} />
          </a>
        </div>
        <div className="hero-stats" aria-label="En quelques chiffres">
          <div><strong>7<span>j</span></strong><small>POUR APPRENDRE</small></div>
          <div><strong>5</strong><small>JOURS DE SPRINT</small></div>
          <div><strong>2</strong><small>GROUPES</small></div>
        </div>
      </div>

      <div className="hero-art" aria-label="Aperçu du projet React à réaliser">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-window">
          <div className="window-bar">
            <span className="window-dots"><i /><i /><i /></span>
            <span>najm-sprint / aperçu</span>
            <span className="window-live"><i /> LIVE</span>
          </div>
          <div className="window-content">
            <div className="preview-nav"><b>NAJM<span>.</span></b><span>Programme&nbsp;&nbsp; Projet&nbsp;&nbsp; Contact</span><i>↗</i></div>
            <div className="preview-copy">
              <span className="preview-label">TON PROCHAIN CHAPITRE COMMENCE ICI</span>
              <strong>Le web, à<br />ta façon.</strong>
              <span className="preview-cta">Découvrir le sprint <ArrowRight size={12} /></span>
            </div>
            <div className="preview-orb"><span>n.</span></div>
            <div className="preview-foot"><span>01 — APPRENDRE</span><span>2026 / 2027</span></div>
          </div>
        </div>
        <div className="floating-note"><span className="note-icon"><Code2 size={17} /></span><span><b>Ton premier projet</b><small>Une idée qui prend forme.</small></span><Check size={16} /></div>
        <span className="art-caption">DE L’IDÉE AU PROJET <ArrowDown size={13} /></span>
      </div>
    </section>
  )
}

function SectionTitle({ number, eyebrow, title, description }) {
  return (
    <div className="section-title">
      <span className="section-number">{number}</span>
      <div>
        <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
    </div>
  )
}

function FeatureCard({ item }) {
  const Icon = item.icon === 'code' ? Code2 : item.icon === 'spark' ? Sparkles : Layers3

  return (
    <article className={`feature-card feature-${item.color}`}>
      <div className="feature-top">
        <span className="feature-icon"><Icon size={20} strokeWidth={1.8} /></span>
        <span className="feature-number">{item.number}</span>
      </div>
      <p className="feature-category">{item.category}</p>
      <h3>{item.title}<span>.</span></h3>
      <p className="feature-description">{item.description}</p>
      <ul>
        {item.details.map((detail) => <li key={detail}><Check size={14} />{detail}</li>)}
      </ul>
    </article>
  )
}

function Program() {
  return (
    <section className="program-section section-shell" id="programme">
      <SectionTitle
        number="01"
        eyebrow="LE PROGRAMME"
        title="Apprendre, pratiquer, créer."
        description="Un parcours simple et concret pour passer de « je découvre » à « je l’ai fait ». Pas à pas, ensemble."
      />
      <div className="feature-grid">
        {program.map((item) => <FeatureCard key={item.number} item={item} />)}
      </div>
      <p className="program-footnote"><span /> PAS BESOIN D’EXPÉRIENCE. JUSTE L’ENVIE D’ESSAYER.</p>
    </section>
  )
}

function Project() {
  return (
    <section className="project-section" id="projet">
      <div className="project-inner section-shell">
        <div className="project-copy">
          <SectionTitle
            number="02"
            eyebrow="LE PROJET"
            title={<>Une landing page.<br /><span>La tienne.</span></>}
            description="Pendant le sprint, tu vas concevoir et coder une page d’accueil pour NAJM. Un projet guidé, mais le résultat portera ta touche."
          />
          <ul className="project-points">
            <li><span>01</span><div><b>Une structure claire</b><small>Construis une page en composants React réutilisables.</small></div><Check size={16} /></li>
            <li><span>02</span><div><b>Un design qui te ressemble</b><small>Travaille les couleurs, la mise en page et les détails.</small></div><Check size={16} /></li>
            <li><span>03</span><div><b>Une page responsive</b><small>Fais en sorte qu’elle fonctionne sur mobile et desktop.</small></div><Check size={16} /></li>
            <li><span>04</span><div><b>Du code que tu comprends</b><small>Présente ton travail et célèbre le chemin parcouru.</small></div><Check size={16} /></li>
          </ul>
          <a className="text-link" href="#contact">Prêt·e à te lancer ? <ArrowUpRight size={16} /></a>
        </div>
        <div className="code-card" aria-label="Exemple de composant React">
          <div className="code-header"><span><i /> <i /> <i /></span><span>src / components / Hero.jsx</span><span>JSX</span></div>
          <div className="code-body">
            <div className="code-line"><span>01</span><code><em>function</em> <b>Hero</b>() {'{'}</code></div>
            <div className="code-line"><span>02</span><code>&nbsp; <em>return</em> (</code></div>
            <div className="code-line"><span>03</span><code>&nbsp;&nbsp;&nbsp; &lt;<i>section</i> <u>className</u>=<strong>"hero"</strong>&gt;</code></div>
            <div className="code-line"><span>04</span><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &lt;<i>h1</i>&gt;</code></div>
            <div className="code-line"><span>05</span><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Une idée,</code></div>
            <div className="code-line"><span>06</span><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; un projet<span>.</span></code></div>
            <div className="code-line"><span>07</span><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &lt;/<i>h1</i>&gt;</code></div>
            <div className="code-line"><span>08</span><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &lt;<i>button</i>&gt;On y va&lt;/<i>button</i>&gt;</code></div>
            <div className="code-line"><span>09</span><code>&nbsp;&nbsp;&nbsp; &lt;/<i>section</i>&gt;</code></div>
            <div className="code-line"><span>10</span><code>&nbsp; )</code></div>
            <div className="code-line"><span>11</span><code>{'}'}</code></div>
          </div>
          <div className="code-footer"><span><span className="code-status" /> Tout commence par un composant.</span><span>React · Vite</span></div>
          <span className="code-sticker">C’EST<br />PARTI <ArrowDownRight size={17} /></span>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="cta-section section-shell" id="contact">
      <div className="cta-panel">
        <div className="cta-spark">✳</div>
        <p className="eyebrow"><span className="eyebrow-line" /> À TOI DE JOUER</p>
        <h2>Ta prochaine idée<br />mérite <span>une semaine.</span></h2>
        <p>Rejoins le prochain Sprint React et transforme ta curiosité en quelque chose de concret.</p>
        <a className="button button-dark" href="mailto:contact@najm-digital.ma?subject=Rejoindre%20le%20Sprint%20React">
          Rejoindre le sprint <ArrowUpRight size={17} />
        </a>
        <span className="cta-note">Une question ? <a href="mailto:contact@najm-digital.ma">Écris-nous</a>, on est là.</span>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer section-shell">
      <a className="brand footer-brand" href="#accueil" aria-label="NAJM, retour en haut">
        <span className="brand-mark">N<span>.</span></span>
        <span className="brand-copy">NAJM<small>FORMATION WEB</small></span>
      </a>
      <p>Apprendre en faisant. Grandir ensemble.</p>
      <nav aria-label="Liens de pied de page">
        <a href="#programme">Programme</a>
        <a href="#projet">Projet</a>
        <a href="mailto:contact@najm-digital.ma">Contact <ArrowUpRight size={12} /></a>
      </nav>
      <span className="copyright">© {copyrightYear} NAJM — Formation web. Tous droits réservés.</span>
    </footer>
  )
}

export default function App() {
  return (
    <div className="najm-site">
      <Header />
      <main>
        <Hero />
        <Program />
        <Project />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
