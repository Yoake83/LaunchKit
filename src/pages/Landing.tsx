import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Layout,
  Type,
  ImageIcon,
  MousePointerClick,
  Move,
  Palette,
  Ellipsis,
  Layers,
  Frame,
  SlidersHorizontal,
  Smartphone,
  Check,
  ArrowRight,
} from 'lucide-react'
import './Landing.css'

const easeOut = [0.16, 1, 0.3, 1] as const

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
}

export default function Landing() {
  return (
    <div className="landing">
      <Nav />
      <Hero />
      <ProductPreview />
      <Features />
      <Templates />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  )
}

function Nav() {
  return (
    <header className="nav">
      <div className="nav-logo">
        <span className="nav-logo-mark">
          <Layout size={13} color="#fff" />
        </span>
        LaunchKit
      </div>
      <nav className="nav-links">
        <a href="#product">Product</a>
        <a href="#templates">Templates</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">FAQ</a>
      </nav>
      <div className="nav-actions">
        <a href="#">Log in</a>
        <Link to="/dashboard" className="btn btn-primary">Start Building</Link>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero-inner"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.span variants={fadeUp} className="eyebrow">Now building in public</motion.span>
        <motion.h1 variants={fadeUp}>
          Build beautiful websites <em>without starting from scratch.</em>
        </motion.h1>
        <motion.p variants={fadeUp} className="lead">
          LaunchKit is a visual editor with an infinite canvas. Drag in sections, tune every
          pixel in a floating inspector, and publish a site that looks handmade — in an afternoon.
        </motion.p>
        <motion.div variants={fadeUp} className="hero-ctas">
          <Link to="/dashboard" className="btn btn-primary btn-lg">
            Start Building <ArrowRight size={15} />
          </Link>
          <a href="#templates" className="btn btn-ghost btn-lg">Browse templates</a>
        </motion.div>
        <motion.p variants={fadeUp} className="hero-meta mono">
          no credit card · export clean code anytime
        </motion.p>
      </motion.div>
    </section>
  )
}

function ProductPreview() {
  return (
    <section className="preview-wrap" id="product">
      <motion.div
        className="canvas-frame"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: easeOut }}
      >
        <div className="canvas-chrome">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <div className="device-switch">
            <span className="active">Desktop</span>
            <span>Tablet</span>
            <span>Mobile</span>
          </div>
        </div>

        <div className="canvas-body">
          <div className="toolbox">
            <span className="mono">TOOLBOX</span>
            <div className="tool-item"><Frame /> Hero</div>
            <div className="tool-item"><Type /> Text</div>
            <div className="tool-item active"><ImageIcon /> Image</div>
            <div className="tool-item"><MousePointerClick /> Button</div>
            <div className="tool-item"><Layers /> Section</div>
          </div>

          <div className="stage">
            <div className="stage-block stage-hero selected">
              <div className="contextual-toolbar">
                <button><Move /></button>
                <button><Palette /></button>
                <button><Type /></button>
                <button><Ellipsis /></button>
              </div>
              <div className="fake-h" />
              <div className="fake-p" />
              <div className="fake-btn" />
            </div>

            <div className="stage-block stage-features">
              {[1, 2, 3].map((i) => (
                <div className="feat-card" key={i}>
                  <div className="fake-icon" />
                  <div className="fake-line" />
                  <div className="fake-line short" />
                </div>
              ))}
            </div>
          </div>

          <div className="inspector">
            <span className="insp-title">Hero — Typography</span>
            <div className="insp-row"><span>Size</span><span className="val">48px</span></div>
            <div className="insp-row"><span>Weight</span><span className="val">700</span></div>
            <div className="insp-row"><span>Color</span><span className="insp-swatch" /></div>
            <div className="insp-row"><span>Align</span><span className="val">center</span></div>
          </div>
        </div>

        <div className="canvas-footer">
          <span>Zoom 100%</span>
          <span className="cursor-tag">Ava is editing</span>
        </div>
      </motion.div>
    </section>
  )
}

const featureList = [
  {
    icon: <Frame />,
    title: 'Infinite canvas',
    desc: 'Zoom out to see the whole site, zoom in to nudge a single pixel. Nothing is ever off-screen.',
  },
  {
    icon: <SlidersHorizontal />,
    title: 'Floating inspector',
    desc: 'Typography, color, and spacing controls appear right beside whatever you\u2019ve selected.',
  },
  {
    icon: <MousePointerClick />,
    title: 'Contextual toolbar',
    desc: 'Select any element and get exactly the tools it needs — nothing buried three menus deep.',
  },
  {
    icon: <Layers />,
    title: 'Layer depth',
    desc: 'Selected elements lift above the canvas, so you always know what you\u2019re editing.',
  },
  {
    icon: <Smartphone />,
    title: 'Responsive by default',
    desc: 'Every section adapts to desktop, tablet, and mobile — preview any breakpoint in one click.',
  },
  {
    icon: <Move />,
    title: 'Smooth, not sluggish',
    desc: 'Panning, zooming, and dragging stay at 60fps, even on a page with a hundred sections.',
  },
]

function Features() {
  return (
    <section className="section section-canvas">
      <div className="section-inner">
        <div className="section-head">
          <span className="eyebrow">Under the hood</span>
          <h2>A canvas that feels like a design tool</h2>
          <p>Not a form with fields. A real spatial workspace — the kind you'd expect from Figma, tuned for shipping a live website.</p>
        </div>
        <div className="features-grid">
          {featureList.map((f) => (
            <motion.div
              className="feature-card"
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4 }}
            >
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const templates = [
  { name: 'Folio', kind: 'Portfolio', from: '#5B5FEF', to: '#8B8EF7' },
  { name: 'Launch', kind: 'Product', from: '#FF6452', to: '#FF9A7D' },
  { name: 'Studio', kind: 'Agency', from: '#17B897', to: '#5FE0C4' },
  { name: 'Field Notes', kind: 'Blog', from: '#12131A', to: '#4A4D59' },
]

function Templates() {
  return (
    <section className="section" id="templates">
      <div className="section-inner">
        <div className="section-head">
          <span className="eyebrow">Starting points</span>
          <h2>Fork a template, make it yours</h2>
          <p>Every template is a real project — open it in the editor and every panel, section, and style is already there to change.</p>
        </div>
        <div className="templates-row">
          {templates.map((t) => (
            <div className="template-card" key={t.name}>
              <div
                className="template-thumb"
                style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}
              >
                <div className="t-line w60" />
                <div className="t-line w40" />
                <div className="t-block" />
              </div>
              <div className="template-meta">
                <span className="mono">{t.kind.toUpperCase()}</span>
                <h4>{t.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const steps = [
  { title: 'Create a project', desc: 'Name your site — LaunchKit sets up a blank canvas or a chosen template instantly.' },
  { title: 'Choose a template', desc: 'Start from a real layout instead of an empty page, or skip this and build from scratch.' },
  { title: 'Edit on the canvas', desc: 'Add and rearrange sections, then tune typography, color, and spacing in the floating inspector.' },
  { title: 'Preview every size', desc: 'Switch between desktop, tablet, and mobile to check the site looks right everywhere.' },
  { title: 'Publish', desc: 'Ship to a LaunchKit domain or your own — your site goes live in seconds.' },
]

function HowItWorks() {
  return (
    <section className="section section-canvas">
      <div className="section-inner">
        <div className="section-head">
          <span className="eyebrow">How it works</span>
          <h2>From blank canvas to live site</h2>
          <p>Five steps, start to finish. No hidden settings pages, no build step to configure.</p>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <div className="step-row" key={s.title}>
              <span className="step-num mono">{String(i + 1).padStart(2, '0')}</span>
              <div className="step-text">
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const testimonials = [
  {
    quote: 'I moved my whole portfolio over in a weekend. The inspector floating right next to what I\u2019m editing sounds small — it isn\u2019t.',
    name: 'Priya Shah',
    role: 'Freelance designer',
    color: '#5B5FEF',
  },
  {
    quote: 'We ship a new landing page for every campaign now instead of asking engineering for a favor. That alone paid for the year.',
    name: 'Marcus Lin',
    role: 'Growth lead, Fernway',
    color: '#FF6452',
  },
  {
    quote: 'The canvas zoom is the detail that sold me — I can see the whole page and still nudge one button by two pixels.',
    name: 'Dee Okafor',
    role: 'Indie maker',
    color: '#17B897',
  },
]

function Testimonials() {
  return (
    <section className="section">
      <div className="section-inner">
        <div className="section-head">
          <span className="eyebrow">From the canvas</span>
          <h2>People building with LaunchKit</h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <p className="quote">{t.quote}</p>
              <div className="testimonial-person">
                <span className="avatar" style={{ background: t.color }}>
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </span>
                <div>
                  <div className="name">{t.name}</div>
                  <div className="role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const plans = [
  {
    plan: 'Free',
    price: '$0',
    period: '',
    desc: 'For trying LaunchKit on a real project.',
    features: ['1 project', 'LaunchKit subdomain', 'All templates', 'Core editor tools'],
    featured: false,
  },
  {
    plan: 'Pro',
    price: '$19',
    period: '/mo',
    desc: 'For freelancers and small teams shipping regularly.',
    features: ['Unlimited projects', 'Custom domains', 'Clean code export', 'Version history', 'Priority support'],
    featured: true,
  },
  {
    plan: 'Team',
    price: '$49',
    period: '/mo',
    desc: 'Shared projects with roles and review.',
    features: ['Everything in Pro', 'Up to 10 seats', 'Shared component library', 'Comments & approvals'],
    featured: false,
  },
]

function Pricing() {
  return (
    <section className="section section-canvas" id="pricing">
      <div className="section-inner">
        <div className="section-head">
          <span className="eyebrow">Pricing</span>
          <h2>Start free. Upgrade when it matters.</h2>
          <p>No seat minimums, no forced annual contract to see the real price.</p>
        </div>
        <div className="pricing-grid">
          {plans.map((p) => (
            <div className={`price-card ${p.featured ? 'featured' : ''}`} key={p.plan}>
              <span className="price-plan">{p.plan}</span>
              <div className="price-amount">{p.price}<span>{p.period}</span></div>
              <p className="price-desc">{p.desc}</p>
              <ul className="price-features">
                {p.features.map((f) => (
                  <li key={f}><Check /> {f}</li>
                ))}
              </ul>
              <Link to="/dashboard" className={`btn ${p.featured ? 'btn-primary' : 'btn-ghost'}`} style={{ width: '100%', justifyContent: 'center' }}>
                {p.plan === 'Free' ? 'Start free' : `Choose ${p.plan}`}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const faqs = [
  { q: 'Do I need to know how to code?', a: 'No. Everything is drag, drop, and adjust in the inspector. If you do know code, Pro plans let you export it and take it anywhere.' },
  { q: 'Can I use my own domain?', a: 'Yes, on Pro and Team plans. Point your existing domain at LaunchKit or buy one directly during setup.' },
  { q: 'What happens to my site if I cancel?', a: 'Your project stays editable. Custom domains and export drop back to what the Free plan includes.' },
  { q: 'Is there a limit on sections or pages?', a: 'No hard limit — the canvas is designed to stay smooth even with a hundred-plus sections on one project.' },
]

function FAQ() {
  return (
    <section className="section" id="faq">
      <div className="section-inner">
        <div className="section-head">
          <span className="eyebrow">Questions</span>
          <h2>Good to know</h2>
        </div>
        <div className="faq-list">
          {faqs.map((f) => (
            <details className="faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  return (
    <section className="section">
      <div className="final-cta">
        <h2>Your next site starts on a blank canvas.</h2>
        <p>Free to start, no credit card, and your first project is live in minutes.</p>
        <Link to="/dashboard" className="btn btn-primary btn-lg">
          Start Building <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="section-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="nav-logo">
              <span className="nav-logo-mark"><Layout size={13} color="#fff" /></span>
              LaunchKit
            </div>
            <p>A visual editor for building and shipping real websites, without starting from scratch.</p>
          </div>
          <div className="footer-cols">
            <div className="footer-col">
              <h5>Product</h5>
              <a href="#product">Editor</a>
              <a href="#templates">Templates</a>
              <a href="#pricing">Pricing</a>
            </div>
            <div className="footer-col">
              <h5>Company</h5>
              <a href="#">About</a>
              <a href="#">Blog</a>
              <a href="#">Careers</a>
            </div>
            <div className="footer-col">
              <h5>Resources</h5>
              <a href="#faq">FAQ</a>
              <a href="#">Docs</a>
              <a href="#">Support</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 LaunchKit</span>
          <span>Built with LaunchKit's own canvas.</span>
        </div>
      </div>
    </footer>
  )
}
