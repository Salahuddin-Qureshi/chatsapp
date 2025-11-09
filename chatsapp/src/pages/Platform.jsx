import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import '../App.css'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Vision', to: '/vision' },
  { label: 'Investors', to: '/investors' },
  { label: 'Contact', href: 'mailto:hello@chatsapp.com' },
]

const platformLayers = [
  {
    title: 'Experience layer',
    items: [
      'Unified inbox with workspace segmentation and AI copilots',
      'Real-time presence, routing, and queue intelligence',
      'Composable UI blocks embeddable in customer-facing products',
    ],
  },
  {
    title: 'Automation layer',
    items: [
      'Visual workflow builder with human-in-the-loop approvals',
      'Event-driven triggers, webhooks, and third-party integrations',
      'Knowledge base and prompt orchestration for AI agents',
    ],
  },
  {
    title: 'Data and governance layer',
    items: [
      'Conversation graph storing structure, context, and outcomes',
      'Role-based access, SOC2-ready audit trails, and regional data residency',
      'Analytics lakehouse powering dashboards and ML enrichment',
    ],
  },
]

const architecture = [
  {
    label: 'Edge delivery',
    description:
      'Globally distributed edge network for sub-100ms message latency and resilient failover.',
  },
  {
    label: 'Realtime fabric',
    description:
      'WebSocket clusters with adaptive fan-out, leveraging topic-based channels for presence, typing, and automations.',
  },
  {
    label: 'Microservice core',
    description:
      'TypeScript services orchestrated via event bus (Kafka/NATS) to isolate auth, messaging, automations, and analytics workloads.',
  },
  {
    label: 'Data backbone',
    description:
      'PostgreSQL for relational truth, elastic cache for speed, and object storage for transcripts, insights, and artefacts.',
  },
]

const integrations = [
  'Salesforce & HubSpot',
  'Slack & Microsoft Teams',
  'Zendesk & ServiceNow',
  'Stripe & Chargebee',
  'Snowflake & BigQuery',
  'OpenAI & Anthropic',
]

function Platform() {
  const ctaButtons = [
    <Link key="investors" className="btn btn--primary" to="/investors">
      Review metrics
    </Link>,
    <Link key="vision" className="btn btn--ghost" to="/vision">
      Understand vision
    </Link>,
  ]

  return (
    <div className="page">
      <header className="page__hero page__hero--gradient">
        <Navbar links={navLinks} cta={ctaButtons} />

        <div className="page__header">
          <span className="tagline">Platform architecture</span>
          <h1>Built to orchestrate human expertise and automation at scale.</h1>
          <p>
            Chatsapp delivers a modular stack that helps revenue, success, and operations teams communicate, automate, and analyse without stitching together five different tools.
          </p>
          <div className="page__actions">
            <Link to="/vision" className="btn btn--ghost btn--large">
              Understand the vision
            </Link>
            <Link to="/investors" className="btn btn--primary btn--large">
              Review business metrics
            </Link>
          </div>
        </div>
      </header>

      <main className="page__content">
        <section className="page__section">
          <div className="page__section-head">
            <span className="tagline">Layered system</span>
            <h2>Every layer is composable so teams can launch fast, then extend.</h2>
            <p>
              Choose the modules you need today and expand without re-platforming. Each layer exposes APIs and SDKs so partners can build on top of Chatsapp.
            </p>
          </div>

          <div className="page__grid page__grid--three">
            {platformLayers.map((layer) => (
              <article key={layer.title} className="page__card">
                <h3>{layer.title}</h3>
                <ul>
                  {layer.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="page__section page__section--dark">
          <div className="page__section-head">
            <span className="tagline">Reference architecture</span>
            <h2>Engineered for reliability, extensibility, and observability.</h2>
            <p>
              Our multi-region architecture abstracts complexity while keeping customers in control of deployment posture.
            </p>
          </div>

          <div className="page__grid page__grid--two">
            {architecture.map((item) => (
              <article key={item.label} className="page__card page__card--dark">
                <h3>{item.label}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page__section">
          <div className="page__section-head">
            <span className="tagline">Ecosystem integrations</span>
            <h2>Plug into your existing stack with certified connectors.</h2>
            <p>
              Chatsapp integrates with the tools your go-to-market, finance, and data teams already rely on—no brittle custom glue code.
            </p>
          </div>

          <div className="integrations">
            {integrations.map((integration) => (
              <span key={integration}>{integration}</span>
            ))}
          </div>
        </section>
      </main>

      <footer className="page__footer">
        <p>© {new Date().getFullYear()} Chatsapp Labs • Platform overview</p>
        <div>
          <Link to="/">Home</Link>
          <Link to="/vision">Vision</Link>
          <Link to="/investors">Investors</Link>
        </div>
      </footer>
    </div>
  )
}

export default Platform

