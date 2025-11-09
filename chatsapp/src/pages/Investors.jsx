import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import '../App.css'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Vision', to: '/vision' },
  { label: 'Platform', to: '/platform' },
  { label: 'Investor relations', href: 'mailto:invest@chatsapp.com' },
]

const traction = [
  {
    value: '180%',
    label: 'Net revenue retention across design partners',
    detail:
      'Teams expand seats and workloads once automation and insights are rolled out across departments.',
  },
  {
    value: '12 weeks',
    label: 'Average time-to-value for enterprise rollout',
    detail:
      'Opinionated onboarding playbooks shorten procurement cycles and deliver measurable ROI in a single quarter.',
  },
  {
    value: '$420k',
    label: 'Annual contract value (top quartile)',
    detail:
      'Chatsapp replaces three to five legacy tools, enabling value-based pricing aligned with productivity lift.',
  },
]

const revenueStreams = [
  {
    title: 'Platform subscriptions',
    copy:
      'Per-seat pricing with tiered automation credits. Usage grows as teams consolidate collaborators and workflows.',
  },
  {
    title: 'Automation bundles',
    copy:
      'Pay-as-you-go task bundles for AI copilots, routing intelligence, and workflow execution—aligned with conversation volume.',
  },
  {
    title: 'Insights add-ons',
    copy:
      'Advanced analytics, sentiment benchmarking, and compliance packs sold to operations and executive stakeholders.',
  },
]

const goToMarket = [
  'Land with revenue and success teams in high-growth SaaS, fintech, and logistics.',
  'Expand into operations, product, and partner teams through modular workspace rollout.',
  'Leverage certified partners for implementation in regulated industries (healthcare, financial services).',
  'Layer community and academy programs to accelerate internal champions and reduce churn.',
]

function Investors() {
  const ctaButtons = [
    <a key="dataroom" className="btn btn--primary" href="mailto:invest@chatsapp.com">
      Request deck
    </a>,
    <Link key="platform" className="btn btn--ghost" to="/platform">
      Product overview
    </Link>,
  ]

  return (
    <div className="page">
      <header className="page__hero page__hero--slate">
        <Navbar links={navLinks} cta={ctaButtons} theme="dark" />

        <div className="page__header">
          <span className="tagline">Investor memo</span>
          <h1>A category-defining conversation OS with expansion built in.</h1>
          <p>
            Chatsapp captures the secular shift toward AI-augmented operations. We consolidate fragmented tooling, increase productivity per agent, and unlock a data asset competitors cannot replicate.
          </p>
          <div className="page__actions">
            <a href="mailto:invest@chatsapp.com" className="btn btn--primary btn--large">
              Request data room
            </a>
            <Link to="/platform" className="btn btn--ghost btn--large">
              Review technology
            </Link>
          </div>
        </div>
      </header>

      <main className="page__content">
        <section className="page__section">
          <div className="page__section-head">
            <span className="tagline">Traction snapshot</span>
            <h2>Design partners are scaling usage and revenue quickly.</h2>
            <p>
              Our early customers include PLG SaaS leaders and digital-first logistics firms. Adoption expands from customer-facing to cross-functional teams within months.
            </p>
          </div>

          <div className="page__grid page__grid--three">
            {traction.map((item) => (
              <article key={item.label} className="page__card">
                <strong className="page__metric">{item.value}</strong>
                <h3>{item.label}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page__section page__section--dark">
          <div className="page__section-head">
            <span className="tagline">Monetisation flywheel</span>
            <h2>Multi-layer revenue model aligned with customer outcomes.</h2>
            <p>
              As conversations and automations increase, expansion happens naturally across seats, workspaces, and insight add-ons.
            </p>
          </div>

          <div className="page__grid page__grid--three">
            {revenueStreams.map((stream) => (
              <article key={stream.title} className="page__card page__card--dark">
                <h3>{stream.title}</h3>
                <p>{stream.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page__section">
          <div className="page__section-head">
            <span className="tagline">Go-to-market engine</span>
            <h2>Repeatable expansion motions drive durable ARR.</h2>
            <p>
              We pair a focused outbound motion with product-led adoption. Implementation partners and academy programs help customers capture value fast.
            </p>
          </div>

          <div className="go-to-market">
            {goToMarket.map((item) => (
              <article key={item}>
                <span className="go-to-market__dot" />
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="page__footer">
        <p>© {new Date().getFullYear()} Chatsapp Labs • Investor relations</p>
        <div>
          <Link to="/">Home</Link>
          <Link to="/vision">Vision</Link>
          <Link to="/platform">Platform</Link>
        </div>
      </footer>
    </div>
  )
}

export default Investors

