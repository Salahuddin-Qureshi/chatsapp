import {
  FiArrowRight,
  FiMessageCircle,
  FiPlay,
  FiShield,
  FiZap,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import '../App.css'

const primaryLinks = [
  { label: 'Vision', to: '/vision' },
  { label: 'Platform', to: '/platform' },
  { label: 'Investors', to: '/investors' },
  { label: 'Login', to: '/login' },
  { label: 'Sign up', to: '/signup' },
]

const heroStats = [
  { value: '45k+', label: 'Daily active teams' },
  { value: '2.1M', label: 'Messages per hour' },
  { value: '99.9%', label: 'Uptime this quarter' },
]

const pillarFeatures = [
  {
    icon: FiMessageCircle,
    title: 'Human-centric messaging',
    description:
      'Deliver rich conversations with smart threading, reactions, and inline automation that keeps teams aligned.',
  },
  {
    icon: FiZap,
    title: 'Lighting-fast presence',
    description:
      'Instant presence sync powered by serverless websockets ensures every participant sees live typing and status.',
  },
  {
    icon: FiShield,
    title: 'Enterprise-grade security',
    description:
      'Role-based access, zero trust policies, and audit-ready logging keep every interaction safe by design.',
  },
]

const workflow = [
  {
    title: 'Connect your team spaces in minutes',
    details:
      'Spin up secure workspaces with custom roles, SSO, and invite flows tailored to customer or internal teams.',
  },
  {
    title: 'Automate the busywork with smart copilots',
    details:
      'Leverage AI-assisted replies, conversation summaries, and contextual search to resolve conversations faster.',
  },
  {
    title: 'Scale globally with observability baked in',
    details:
      'Track sentiment, performance, and adoption through interactive dashboards and streaming event logs.',
  },
]

const spotlight = [
  {
    metric: '38%',
    highlight: 'Faster resolutions',
    description:
      'Teams cut resolution times nearly in half using live presence, knowledge suggestions, and workflow automation.',
  },
  {
    metric: '24/7',
    highlight: 'AI coverage',
    description:
      'Copilots maintain coverage across time zones, triaging requests and surfacing context when people come online.',
  },
  {
    metric: '5 min',
    highlight: 'Setup to launch',
    description:
      'Opinionated defaults and prebuilt templates get your first workspace live before the next standup.',
  },
]

const testimonials = [
  {
    quote:
      '“Chatsapp became our mission control. Every conversation is actionable, searchable, and powered by insights we can trust.”',
    name: 'Ava Thompson',
    role: 'Director of Customer Success • Northwind Labs',
  },
  {
    quote:
      '“The automation layer is the breakthrough—our agents collaborate with AI to personalise responses in seconds.”',
    name: 'Mateo García',
    role: 'Head of Operations • PulseWave',
  },
]

function Home() {
  const heroCta = [
    <a key="demo" className="btn btn--ghost" href="#resources">
      View demo
    </a>,
    <Link key="login" className="btn btn--ghost" to="/login">
      Access workspace
    </Link>,
    <Link key="build" className="btn btn--primary" to="/platform">
      Start building
      <FiArrowRight aria-hidden="true" />
    </Link>,
  ]

  return (
    <div className="landing">
      <div className="landing__halo landing__halo--one" />
      <div className="landing__halo landing__halo--two" />

      <header className="hero" id="home">
        <Navbar links={primaryLinks} cta={heroCta} />

        <div className="hero__content">
          <div className="hero__copy">
            <span className="tagline">Where meaningful work happens</span>
            <h1>
              A chat operating system for the next generation of high-speed
              teams.
            </h1>
            <p>
              Orchestrate human and AI collaboration in one place. Chatsapp
              brings messaging, automation, and insights together so every
              conversation becomes momentum.
            </p>

            <div className="hero__actions">
              <Link to="/platform" className="btn btn--primary btn--large">
                Launch workspace
                <FiArrowRight aria-hidden="true" />
              </Link>
              <Link to="/vision" className="btn btn--link">
                <FiPlay aria-hidden="true" />
                Product roadmap
              </Link>
              <Link to="/signup" className="btn btn--ghost btn--large">
                Create account
              </Link>
            </div>

            <div className="hero__stats">
              {heroStats.map((stat) => (
                <article key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero__visual">
            <div className="visual__card">
              <header className="visual__header">
                <span className="visual__status">
                  <span className="visual__pulse" />
                  Connected • Synced
                </span>
                <span className="visual__label">Live workspace</span>
              </header>

              <div className="visual__body">
                <div className="visual__col visual__col--left">
                  <span className="visual__section">Strategic room</span>
                  <ul>
                    <li className="active">
                      Growth Standup <span>7</span>
                    </li>
                    <li>Product Braintrust</li>
                    <li>AI Copilot Feed</li>
                    <li>Voice of Customer</li>
                  </ul>
                </div>
                <div className="visual__col visual__col--right">
                  <div className="visual__bubble">
                    <span className="bubble__meta">
                      Alex Li • 09:41 <strong>typing…</strong>
                    </span>
                    <p>
                      Can we ship the AI summariser to the beta cohort this
                      Friday? The analytics look promising.
                    </p>
                  </div>
                  <div className="visual__bubble visual__bubble--self">
                    <span className="bubble__meta">
                      You • 09:42 <strong>delivered</strong>
                    </span>
                    <p>
                      Yes, auto-rollout is queued. Copilot will brief every
                      workspace with highlights.
                    </p>
                  </div>
                  <div className="visual__command">
                    <span>Draft an update for the launch channel…</span>
                    <button>/ask-copilot</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="pillars" id="platform">
          <div className="section__head">
            <span className="tagline">Platform pillars</span>
            <h2>Build an immersive messaging universe for your organisation.</h2>
            <p>
              Modular architecture, API-first integrations, and human-centred
              patterns help you move faster without losing craft.
            </p>
          </div>
          <div className="pillars__grid">
            {pillarFeatures.map((feature) => {
              const Icon = feature.icon

              return (
                <article key={feature.title} className="pillar">
                  <span className="pillar__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <button className="link">
                    Explore capability
                    <span aria-hidden="true">→</span>
                  </button>
                </article>
              )
            })}
          </div>
        </section>

        <section className="workflow" id="workflow">
          <div className="workflow__intro">
            <span className="tagline">Workflow orchestration</span>
            <h2>Your playbook to orchestrate conversations that scale.</h2>
            <p>
              Activate powerful automation while keeping teams adaptable with a
              clear, humane workflow that feels invisible.
            </p>
          </div>
          <div className="workflow__grid">
            {workflow.map((step, index) => (
              <article key={step.title}>
                <div className="step__badge">{index + 1}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.details}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="spotlight" id="insights">
          <div className="spotlight__intro">
            <span className="tagline">Impact in motion</span>
            <h2>Insights that illuminate the real impact of every thread.</h2>
            <p>
              Track velocity, impact, and sentiment with real-time dashboards
              that turn conversation data into confident decisions.
            </p>
          </div>
          <div className="spotlight__cards">
            {spotlight.map((item) => (
              <article key={item.highlight}>
                <strong>{item.metric}</strong>
                <h3>{item.highlight}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="testimonials" id="resources">
          <div className="testimonials__head">
            <span className="tagline">Loved by modern operators</span>
            <h2>Designed for teams who obsess over experience.</h2>
            <p>
              From fast-scaling startups to global support organisations,
              Chatsapp powers habit-forming communication that teams rely on.
            </p>
          </div>
          <div className="testimonials__grid">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.name}>
                <p>{testimonial.quote}</p>
                <footer>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="cta">
          <div className="cta__card">
            <div>
              <span className="tagline">Ready when you are</span>
              <h2>Launch your first workspace and invite the team today.</h2>
              <p>
                Start free, automate with AI, and elevate every conversation.
                Scale with enterprise controls when you need them.
              </p>
            </div>
            <div className="cta__actions">
              <button className="btn btn--primary btn--large">
                Create workspace
              </button>
              <button className="btn btn--ghost btn--large">
                Talk to product
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__brand">
          <span className="brand__mark">Chatsapp</span>
          <span className="footer__tagline">Conversation intelligence studio</span>
        </div>
        <div className="footer__links">
          <a href="#platform">Platform</a>
          <a href="#workflow">Workflow</a>
          <a href="#insights">Insights</a>
          <a href="#resources">Resources</a>
        </div>
        <p className="footer__meta">
          © {new Date().getFullYear()} Chatsapp Labs. Crafted for velocity.
        </p>
      </footer>
    </div>
  )
}

export default Home
