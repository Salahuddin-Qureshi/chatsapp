import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiArrowRight, FiHash, FiLock, FiMail, FiPhone, FiUser } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { apiRequest } from '../utils/api'
import { saveSession } from '../utils/session'
import '../App.css'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Vision', to: '/vision' },
  { label: 'Platform', to: '/platform' },
  { label: 'Investors', to: '/investors' },
]

function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    teamSize: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const payload = {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phone: form.phone || undefined,
        teamSize: form.teamSize ? Number.parseInt(form.teamSize, 10) : undefined,
        password: form.password,
      }

      const result = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
      })

      saveSession(result)
      navigate('/workspace')
    } catch (requestError) {
      const message =
        requestError instanceof Error ? requestError.message : 'Unable to create workspace'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth">
      <header className="auth__header">
        <Navbar links={navLinks} cta={[]} />
      </header>

      <main className="auth__body">
        <section className="auth__panel">
          <div className="auth__welcome">
            <span className="tagline">Create workspace</span>
            <h1>Launch Chatsapp for your entire organisation.</h1>
            <p>
              Build a shared operating system for every conversation. Invite collaborators, connect
              data sources, and automate in minutes.
            </p>
          </div>

          <form className="auth__form auth__form--grid" onSubmit={handleSubmit} noValidate>
            {error ? <p className="auth__error">{error}</p> : null}

            <label htmlFor="signup-first">First name</label>
            <div className="auth__input">
              <FiUser aria-hidden="true" />
              <input
                id="signup-first"
                name="firstName"
                type="text"
                placeholder="Alex"
                autoComplete="given-name"
                value={form.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <label htmlFor="signup-last">Last name</label>
            <div className="auth__input">
              <FiUser aria-hidden="true" />
              <input
                id="signup-last"
                name="lastName"
                type="text"
                placeholder="Li"
                autoComplete="family-name"
                value={form.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <label htmlFor="signup-email">Company email</label>
            <div className="auth__input">
              <FiMail aria-hidden="true" />
              <input
                id="signup-email"
                name="email"
                type="email"
                placeholder="alex@brightbox.io"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <label htmlFor="signup-phone">Phone</label>
            <div className="auth__input">
              <FiPhone aria-hidden="true" />
              <input
                id="signup-phone"
                name="phone"
                type="tel"
                placeholder="+1 800 555 0101"
                autoComplete="tel"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <label htmlFor="signup-age">Team size</label>
            <div className="auth__input">
              <FiHash aria-hidden="true" />
              <input
                id="signup-age"
                name="teamSize"
                type="number"
                min="1"
                placeholder="25"
                value={form.teamSize}
                onChange={handleChange}
              />
            </div>

            <label htmlFor="signup-password">Password</label>
            <div className="auth__input">
              <FiLock aria-hidden="true" />
              <input
                id="signup-password"
                name="password"
                type="password"
                placeholder="Create a strong password"
                autoComplete="new-password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn--primary btn--large auth__submit"
              disabled={loading}
            >
              {loading ? 'Creating…' : 'Create workspace'}
              {!loading ? <FiArrowRight aria-hidden="true" /> : null}
            </button>
          </form>

          <p className="auth__switch">
            Already have access? <Link to="/login">Sign in instead</Link>
          </p>
        </section>

        <aside className="auth__aside">
          <div className="auth__highlight">
            <h2>Launch in days, not months</h2>
            <p>
              Guided onboarding, sandbox workspaces, and turnkey integrations ensure your first
              team is live within the week.
            </p>
          </div>
          <ul className="auth__list">
            <li>Connect CRM, billing, and help desk with native integrations.</li>
            <li>Spin up AI copilots that match your tone and escalation rules.</li>
            <li>Monitor adoption with workspace analytics from day one.</li>
          </ul>
        </aside>
      </main>
    </div>
  )
}

export default Signup

