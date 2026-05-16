import { useState } from 'react'
import { motion } from 'framer-motion'
import './App.css'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }
  })
}

function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const links = [
    ['#about', 'About'],
    ['#pillars', 'Pillars'],
    ['#programs', 'Programs'],
    ['#roadmap', 'Roadmap'],
    ['#faq', 'FAQ'],
  ]
  return (
    <>
      <div className="flag-stripe">
        <span className="b" /><span className="w" /><span className="r" /><span className="w" /><span className="g" />
      </div>
      <nav className="nav">
        <div className="nav-inner">
          <a href="#top" className="logo" onClick={close}>
            <span className="logo-mark" />
            KNIE
          </a>
          <div className="nav-links">
            {links.map(([h, l]) => <a key={h} href={h}>{l}</a>)}
          </div>
          <a href="#join" className="nav-cta">Join Movement →</a>
          <button
            className={`nav-toggle ${open ? 'open' : ''}`}
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {links.map(([h, l]) => <a key={h} href={h} onClick={close}>{l}</a>)}
        <a href="#join" className="nav-cta" onClick={close}>Join Movement →</a>
      </div>
    </>
  )
}

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-bg">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>
      <div className="hero-grid">
        <div>
          <motion.div className="eyebrow-pill" initial="hidden" animate="visible" variants={fadeUp}>
            <span className="dot" />
            A NATIONAL MOVEMENT · EST. 2026
          </motion.div>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1}>
            Kenya National <span className="underline red">Innovation</span> & <span className="gradient">Entrepreneurship</span>
          </motion.h1>
          <motion.p className="hero-tagline" initial="hidden" animate="visible" variants={fadeUp} custom={1.5} style={{fontSize:'1.25rem',fontWeight:600,color:'#444',margin:'0.5rem 0 1rem'}}>
            Kenya will experience transformation through innovation & entrepreneurship.
          </motion.p>
          <motion.p className="lead" initial="hidden" animate="visible" variants={fadeUp} custom={2}>
            KNIE is the Kenya National Innovation & Entrepreneurship Movement — uniting founders, students, investors and changemakers to raise <strong>one million Kenyan entrepreneurs</strong> and transform our economy from within.
          </motion.p>
          <motion.div className="cta-row" initial="hidden" animate="visible" variants={fadeUp} custom={3}>
            <a className="btn btn-primary" href="#join">Join the Movement <span className="arrow">→</span></a>
            <a className="btn btn-secondary" href="#about">Discover KNIE</a>
          </motion.div>
          <motion.div className="hero-meta" initial="hidden" animate="visible" variants={fadeUp} custom={4}>
            <div className="hero-meta-item">
              <div className="num">1M+</div>
              <div className="lbl">Entrepreneurs Goal</div>
            </div>
            <div className="hero-meta-item">
              <div className="num red">47</div>
              <div className="lbl">Counties</div>
            </div>
            <div className="hero-meta-item">
              <div className="num green">100%</div>
              <div className="lbl">Kenyan Built</div>
            </div>
          </motion.div>
        </div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="shield"
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          >
            <div className="shield-stripes">
              <div className="s1" /><div className="s2" /><div className="s3" /><div className="s4" /><div className="s5" />
            </div>
            <div className="shield-center"><span>KNIE</span></div>
          </motion.div>
          <motion.div
            className="floating-card fc-1"
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
          >
            <div className="fc-icon">◆</div>
            <div>
              <strong>1M+ Goal</strong>
              <small>Entrepreneurs by 2030</small>
            </div>
          </motion.div>
          <motion.div
            className="floating-card fc-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.7 }}
          >
            <div className="fc-icon">●</div>
            <div>
              <strong>47 Counties</strong>
              <small>Nationwide reach</small>
            </div>
          </motion.div>
          <motion.div
            className="floating-card fc-3"
            animate={{ x: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1.2 }}
          >
            <div className="fc-icon">▲</div>
            <div>
              <strong>Live</strong>
              <small>Across Kenya</small>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </header>
  )
}

function Marquee() {
  const items = ['INNOVATION', 'ENTREPRENEURSHIP', 'TRANSFORMATION', 'KENYA', 'MOVEMENT', 'IDEAS']
  const loop = [...items, ...items, ...items]
  return (
    <div className="marquee">
      <div className="marquee-track">
        {loop.map((t, i) => (
          <div className={`marquee-item ${i % 2 === 1 ? 'outline' : ''}`} key={i}>
            {t}<span className="star" />
          </div>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <div className="eyebrow">Who We Are</div>
          <p className="manifesto">
            <span className="strike">We are not</span> a conference.<br />
            <span className="strike">We are not</span> a hashtag.<br />
            We are a <span className="h-red">national movement</span> raising one million Kenyan entrepreneurs to transform our economy through <span className="h-green">innovation</span>.
          </p>
        </motion.div>

        <div className="about-grid">
          {[
            { big: '2026', label: 'Movement Launch — Building a generation of Kenyan founders.' },
            { big: '47 / 47', label: 'Counties — Every region of Kenya included by design, not by chance.' },
            { big: '∞', label: 'Possibilities — Because no idea from Kenya is too small to scale globally.' },
          ].map((s, i) => (
            <motion.div className="about-stat" key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp} custom={i}>
              <div className="big">{s.big}</div>
              <div className="label">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pillars() {
  const items = [
    {
      n: '01', cls: 'p-1', icon: '◆', title: 'Innovation',
      body: 'Cultivating bold ideas, R&D culture, and creative problem-solving that turns Kenyan challenges into world-class solutions.',
      list: ['Idea labs in every county', 'Open innovation challenges', 'University–industry bridges'],
    },
    {
      n: '02', cls: 'p-2', icon: '▲', title: 'Entrepreneurship',
      body: 'Equipping a million founders with the mindset, mentorship, networks and capital to launch and scale lasting enterprises.',
      list: ['Founder bootcamps', 'Capital access programs', 'Mentor matchmaking'],
    },
    {
      n: '03', cls: 'p-3', icon: '●', title: 'Transformation',
      body: 'Driving systemic economic change — from grassroots ventures in every county to nationwide policy and prosperity.',
      list: ['Policy advocacy', 'Ecosystem partnerships', 'Measurable impact reporting'],
    },
  ]
  return (
    <section id="pillars" className="pillars-section">
      <div className="container">
        <motion.div className="section-head" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <div className="eyebrow">Our Three Pillars</div>
          <h2>Three forces, <span className="accent">one Kenya</span> moving forward.</h2>
          <p className="section-lead">Everything we build sits on these three foundations — designed in harmony, like the stripes on our flag.</p>
        </motion.div>
        <div className="pillars">
          {items.map((p, i) => (
            <motion.div className={`pillar ${p.cls}`} key={p.title}
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp} custom={i}>
              <div className="pillar-num">— PILLAR {p.n}</div>
              <div className="pillar-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <ul className="pillar-list">
                {p.list.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Vision() {
  return (
    <section id="vision" className="vm-section">
      <div className="container">
        <div className="vm-grid">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
            <div className="eyebrow">Vision · Mission · Motto</div>
            <h2 style={{ marginBottom: 32 }}>Raise <span className="accent">one million</span> entrepreneurs.</h2>
            <div className="vm-cards">
              <div className="vm-card vision">
                <div className="vm-num">01</div>
                <div>
                  <div className="vm-card-label">VISION</div>
                  <h4>Raise over one million entrepreneurs who shape Kenya's future.</h4>
                  <p>A generation of builders, creators and risk-takers in every county.</p>
                </div>
              </div>
              <div className="vm-card mission">
                <div className="vm-num">02</div>
                <div>
                  <div className="vm-card-label">MISSION</div>
                  <h4>Transform the economy through innovation and entrepreneurship.</h4>
                  <p>From job seekers to job creators — rewriting Kenya's economic story.</p>
                </div>
              </div>
              <div className="vm-card motto">
                <div className="vm-num">03</div>
                <div>
                  <div className="vm-card-label">MOTTO</div>
                  <h4>To the spirit of innovation — alive in every Kenyan.</h4>
                  <p>Because the next world-changing idea is already inside someone here.</p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div className="vm-visual"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <div className="vm-visual-overlay" />
            <div className="vm-visual-text">
              <div className="big">1M+</div>
              <div className="small">ENTREPRENEURS · BY 2030</div>
            </div>
            <div className="vm-floating">
              <span>KENYA</span>
              <span>NATIONAL</span>
              <span>MOVEMENT</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Programs() {
  const programs = [
    { tag: 'PILLAR · IGNITE', tagCls: 't-1', title: 'Spark Summits', body: 'High-energy events bringing together founders, students, and creators in every county to ignite the entrepreneurial mindset.', meta: ['47 counties', 'Quarterly'] },
    { tag: 'PILLAR · EQUIP', tagCls: 't-2', title: 'Founder Academy', body: '12-week intensive bootcamp covering ideation, validation, MVP building, and go-to-market for early-stage founders.', meta: ['12 weeks', '500 cohorts/yr'] },
    { tag: 'PILLAR · CONNECT', tagCls: 't-3', title: 'KNIE Network', body: 'A national mentor network linking experienced operators with first-time founders across all sectors and stages.', meta: ['5000+ mentors', 'Lifetime'] },
    { tag: 'PILLAR · SCALE', tagCls: 't-4', title: 'Capital Bridge', body: 'Direct connections to angel investors, VCs, grant programs and government funds for vetted KNIE-backed ventures.', meta: ['Pre-seed → Series A', 'Curated'] },
    { tag: 'INITIATIVE', tagCls: 't-1', title: 'Innovation Labs', body: 'Physical and virtual co-creation spaces where students and founders prototype solutions to Kenya\'s biggest challenges.', meta: ['10 hubs', 'Always open'] },
    { tag: 'INITIATIVE', tagCls: 't-2', title: 'Youth in Innovation', body: 'High-school and university programs introducing entrepreneurial thinking to Kenya\'s next generation early.', meta: ['Age 14+', 'Curriculum-led'] },
    { tag: 'INITIATIVE', tagCls: 't-3', title: 'Women Founders', body: 'Dedicated tracks, mentorship and funding pipelines built specifically for women entrepreneurs across Kenya.', meta: ['Inclusive', '50/50 target'] },
    { tag: 'INITIATIVE', tagCls: 't-4', title: 'Diaspora Bridge', body: 'Connecting Kenyans abroad with home-grown ventures — exporting expertise, importing investment.', meta: ['Global', 'Year-round'] },
  ]
  return (
    <section id="programs" className="programs-section">
      <div className="container">
        <motion.div className="section-head" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <div className="eyebrow">Programs & Initiatives</div>
          <h2>Eight programs.<br />One unstoppable engine.</h2>
          <p className="section-lead">From the first spark of an idea to nationwide scale — KNIE supports every stage of the founder journey through dedicated, expert-led programs.</p>
        </motion.div>
        <div className="programs-grid">
          {programs.map((p, i) => (
            <motion.div className="program" key={p.title}
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
              variants={fadeUp} custom={i % 4}>
              <span className={`program-tag ${p.tagCls}`}>{p.tag}</span>
              <h4>{p.title}</h4>
              <p>{p.body}</p>
              <div className="program-meta">
                <span>{p.meta[0]}</span>
                <span>{p.meta[1]}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stats() {
  const stats = [
    { n: '1M+', l: 'Entrepreneurs Goal', d: 'Raised by 2030' },
    { n: '47', l: 'Counties Reached', d: 'Every region engaged' },
    { n: '8', l: 'Active Programs', d: 'Across the journey' },
    { n: '01', l: 'United Movement', d: 'One Kenya, one mission' },
  ]
  return (
    <section className="stats">
      <div className="container">
        <motion.div className="section-head center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>The Numbers</div>
          <h2>Built to move the <span className="accent-g">nation</span>.</h2>
        </motion.div>
        <div className="stats-grid">
          {stats.map((s, i) => (
            <motion.div key={i} className="stat"
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp} custom={i}>
              <div className="num">{s.n}</div>
              <div className="lbl">{s.l}</div>
              <div className="desc">{s.d}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function How() {
  const steps = [
    { n: 'STEP 01', t: 'Ignite', d: 'We spark the entrepreneurial mindset through summits, talks and grassroots campaigns reaching every Kenyan county.' },
    { n: 'STEP 02', t: 'Equip', d: 'Founders gain mentorship, training, networks and access to capital through our structured academy programs.' },
    { n: 'STEP 03', t: 'Connect', d: 'We unite innovators across all 47 counties into one collaborative, high-trust national network of operators.' },
    { n: 'STEP 04', t: 'Scale', d: 'Proven ventures grow nationally and globally — transforming Kenya\'s economy from the inside out.' },
  ]
  return (
    <section id="how" className="how-section">
      <div className="container">
        <motion.div className="section-head" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <div className="eyebrow">How We Move</div>
          <h2>From spark to scale —<br />a four-step movement.</h2>
        </motion.div>
        <div className="how-grid">
          {steps.map((s, i) => (
            <motion.div className="how-card" key={s.n}
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp} custom={i}>
              <div className="how-num">— {s.n}</div>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const t = [
    { q: 'KNIE is the spark Kenya needed. For the first time, founders from every corner of the country are speaking the same language.', name: 'Wanjiru Kamau', role: 'Founder, AgriTech Startup', color: 'var(--red)' },
    { q: 'The Founder Academy didn\'t just give me skills — it gave me a network that opened doors I didn\'t know existed.', name: 'David Otieno', role: 'CEO, Fintech Venture', color: 'var(--green)' },
    { q: 'This is not another talk shop. KNIE is building real infrastructure for entrepreneurs across all 47 counties.', name: 'Amina Hassan', role: 'Innovation Lab Lead', color: 'var(--ink)' },
  ]
  return (
    <section className="testi-section">
      <div className="container">
        <motion.div className="section-head" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <div className="eyebrow">Voices of the Movement</div>
          <h2>What Kenyans are saying.</h2>
        </motion.div>
        <div className="testi-grid">
          {t.map((tt, i) => (
            <motion.div className="testi" key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp} custom={i}>
              <div className="testi-quote">"{tt.q}"</div>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: tt.color }}>{tt.name[0]}</div>
                <div>
                  <strong>{tt.name}</strong>
                  <small>{tt.role}</small>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Roadmap() {
  const milestones = [
    { year: '2026 · Q1', title: 'Launch & National Tour', body: 'Official launch of KNIE with the inaugural Spark Summit tour reaching all 47 counties — building the foundation of the movement.' },
    { year: '2026 · Q3', title: 'Founder Academy v1', body: 'First 500-founder cohort kicks off with the 12-week intensive bootcamp, supported by 1,000 vetted mentors.' },
    { year: '2027', title: '10 Innovation Hubs', body: 'Permanent physical innovation hubs open in major counties — co-creation spaces where Kenyans build the future together.' },
    { year: '2028', title: 'Capital Bridge Live', body: '$50M+ in pre-seed and seed capital deployed to KNIE-backed ventures through partner VCs and angel networks.' },
    { year: '2030', title: '1 Million Entrepreneurs', body: 'The goal achieved — one million Kenyans actively building, leading, or scaling enterprises. A transformed economy.' },
  ]
  return (
    <section id="roadmap" className="roadmap-section">
      <div className="container">
        <motion.div className="section-head" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <div className="eyebrow">The Road Ahead</div>
          <h2>Our path to <span className="accent">2030</span>.</h2>
          <p className="section-lead">A clear, ambitious roadmap — measurable milestones from today's spark to a million entrepreneurs shaping Kenya's economy.</p>
        </motion.div>
        <div className="timeline">
          {milestones.map((m, i) => (
            <motion.div className="timeline-item" key={m.year}
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp} custom={i}>
              <div className="timeline-dot" />
              <div className="timeline-year">{m.year}</div>
              <h4>{m.title}</h4>
              <p>{m.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState(0)
  const items = [
    { q: 'What exactly is KNIE?', a: 'KNIE — the Kenya National Innovation & Entrepreneurship Movement — is a nationwide initiative uniting founders, students, mentors and investors with one mission: raising over one million Kenyan entrepreneurs by 2030.' },
    { q: 'Who can join the movement?', a: 'Anyone in Kenya (or in the Kenyan diaspora) who wants to build, mentor, fund, or champion entrepreneurship. Founders, students, professionals, investors, educators — every role matters.' },
    { q: 'Is there a cost to participate?', a: 'Core movement membership is free. Specific programs like the Founder Academy may have nominal fees, with scholarships available for those who need them. Nothing should stand between a Kenyan and their idea.' },
    { q: 'How is KNIE funded?', a: 'Through a mix of corporate partnerships, government collaboration, philanthropic grants, and program sponsorships — all directed at building Kenyan entrepreneurial capacity.' },
    { q: 'How do I get involved as a mentor or partner?', a: 'Reach out through the join form below or email hello@knie.ke. We onboard new mentors and partners monthly into the network.' },
    { q: 'Does KNIE work outside Nairobi?', a: 'Absolutely — by design. Every program is built to reach all 47 counties. Rural founders are not an afterthought; they are central to the movement.' },
  ]
  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <motion.div className="section-head center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Frequently Asked</div>
          <h2>Questions, answered.</h2>
        </motion.div>
        <div className="faq-list">
          {items.map((it, i) => (
            <div key={i} className={`faq-item ${open === i ? 'open' : ''}`} onClick={() => setOpen(open === i ? -1 : i)}>
              <div className="faq-q">
                <span>{it.q}</span>
                <span className="faq-toggle">+</span>
              </div>
              <div className="faq-a">{it.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section id="join" className="cta-section">
      <div className="container">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Be Part Of It</div>
          <h2>The future of Kenya is built by <span className="accent">those who dare</span>.</h2>
          <p>Drop your email and we'll let you know when the nearest Spark Summit lands in your county — and how to join the movement.</p>
          <form className="cta-form" onSubmit={(e) => { e.preventDefault(); alert('Karibu! We\'ll be in touch.'); }}>
            <input type="email" placeholder="your@email.com" required />
            <button type="submit">Join KNIE →</button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="foot-top">
        <motion.div className="foot-big"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}>
          One Kenya. <span className="grad">One Movement.</span>
        </motion.div>
        <div className="foot-grid">
          <div>
            <div className="logo"><span className="logo-mark" />KNIE</div>
            <p>Kenya National Innovation & Entrepreneurship Movement. Transforming our economy through innovation and entrepreneurship — one founder at a time.</p>
          </div>
          <div className="foot-col">
            <h5>Explore</h5>
            <a href="#about">About</a>
            <a href="#pillars">Pillars</a>
            <a href="#programs">Programs</a>
            <a href="#roadmap">Roadmap</a>
            <a href="#faq">FAQ</a>
          </div>
          <div className="foot-col">
            <h5>Engage</h5>
            <a href="#join">Join</a>
            <a href="#">Partner</a>
            <a href="#">Mentor</a>
            <a href="#">Sponsor</a>
            <a href="#">Volunteer</a>
          </div>
          <div className="foot-col">
            <h5>Connect</h5>
            <a href="#">Twitter / X</a>
            <a href="#">LinkedIn</a>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
            <a href="mailto:hello@knie.ke">hello@knie.ke</a>
          </div>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© 2026 KNIE — Made in Kenya 🇰🇪</span>
        <span>Nairobi · Mombasa · Kisumu · Eldoret · 43 more</span>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Pillars />
      <Vision />
      <Programs />
      <Stats />
      <How />
      <Testimonials />
      <Roadmap />
      <FAQ />
      <CTA />
      <Footer />
    </>
  )
}
