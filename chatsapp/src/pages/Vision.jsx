import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import '../App.css'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Platform', to: '/platform' },
  { label: 'Investors', to: '/investors' },
  { label: 'Contact', href: 'mailto:hello@chatsapp.com' },
]

const milestones = [
  {
    year: '2024',
    label: 'Private alpha',
    detail:
      'Piloted with three high-velocity SaaS teams to validate human + AI collaboration loops inside shared workspaces.',
  },
  {
    year: '2025',
    label: 'Chatsapp OS launch',
    detail:
      'Introduced modular automation, unified data layer, and insight dashboards to replace legacy chat + ticket stacks.',
  },
  {
    year: '2026',
    label: 'Global scale',
    detail:
      'Expanding to regulated industries with enterprise compliance, regional data residency, and extensible API ecosystem.',
  },
]

const differentiators = [
  {
    title: 'Unified conversation graph',
    copy:
      'Every interaction—human or automated—is captured in a structured graph. Teams can replay context, audit decisions, and feed product intelligence without stitching tools together.',
  },
  {
    title: 'AI copilots in the flow of work',
    copy:
      'Instead of isolated bots, copilots live alongside teammates. They summarise, recommend, and automate while people stay in control of tone, timing, and escalation.',
  },
  {
    title: 'Enterprise-grade governance',
    copy:
      'Role-based access, air-gapped workspaces, and observability at scale mean operators can adopt Chatsapp without sacrificing compliance or security posture.',
  },
]

const marketSignals = [
  {
    value: '$46B',
    label: 'Conversational intelligence TAM by 2028',
  },
  {
    value: '68%',
    label: 'Global leaders prioritising AI-augmented service',
  },
  {
    value: '3.4x',
    label: 'Productivity lift for teams unifying chat + automation',
  },
]

function Vision() {
  const ctaButtons = [
    <Link key="platform" className="btn btn--primary" to="/platform">
      Explore platform
    </Link>,
    <a key="contact" className="btn btn--ghost" href="mailto:hello@chatsapp.com">
      Talk to product
    </a>,
  ]

  return (
    <div className="page">
      <header className="page__hero">
        <Navbar links={navLinks} cta={ctaButtons} />

        <div className="page__header">
          <span className="tagline">Product vision</span>
          <h1>The operating system for mission-critical conversations.</h1>
          <p>
            We are building the central nervous system for teams who measure their performance in minutes, not months. Chatsapp blends human empathy, AI velocity, and observable data into a single canvas so every conversation advances the mission.
          </p>
          <div className="page__actions">
            <Link to="/platform" className="btn btn--primary btn--large">
              Explore the platform
            </Link>
            <Link to="/investors" className="btn btn--ghost btn--large">
              View investor memo
            </Link>
          </div>
        </div>
      </header>

      <main className="page__content">
        <section className="page__section">
          <div className="page__section-head">
            <span className="tagline">Strategic anchors</span>
            <h2>Designing for a world where conversations are the product.</h2>
            <p>
              High-growth organisations rely on real-time collaboration across customer success, operations, sales, and product. Chatsapp eliminates the blind spots by providing a shared, intelligent workspace.
            </p>
          </div>

          <div className="page__grid page__grid--three">
            {differentiators.map((item) => (
              <article key={item.title} className="page__card">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page__section page__section--dark">
          <div className="page__section-head">
            <span className="tagline">Market signals</span>
            <h2>Macro tailwinds are pulling next-gen collaboration forward.</h2>
            <p>
              Companies are consolidating fragmented chat, ticketing, and automation tooling. Chatsapp offers a single plane they can operate and scale with confidence.
            </p>
          </div>

          <div className="page__stats">
            {marketSignals.map((signal) => (
              <div key={signal.label} className="page__stat">
                <strong>{signal.value}</strong>
                <span>{signal.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="page__section">
          <div className="page__section-head">
            <span className="tagline">Roadmap milestones</span>
            <h2>Execution cadence that compounds advantage over time.</h2>
            <p>
              We ship in tight loops, pairing customer advisory boards with an internal product research lab to validate every release before scale.
            </p>
          </div>

          <div className="timeline">
            {milestones.map((milestone) => (
              <article key={milestone.year} className="timeline__item">
                <span className="timeline__year">{milestone.year}</span>
                <div className="timeline__body">
                  <h3>{milestone.label}</h3>
                  <p>{milestone.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="page__footer">
        <p>© {new Date().getFullYear()} Chatsapp Labs • Building the conversation OS</p>
        <div>
          <Link to="/">Home</Link>
          <Link to="/platform">Platform</Link>
          <Link to="/investors">Investors</Link>
        </div>
      </footer>
    </div>
  )
}

export default Vision

