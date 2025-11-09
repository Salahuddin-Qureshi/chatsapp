import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiArrowRight, FiLock, FiMail } from 'react-icons/fi'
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

function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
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
      const result = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(form),
      })

      saveSession(result)
      navigate('/workspace')
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : 'Unable to sign in'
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
            <span className="tagline">Welcome back</span>
            <h1>Sign in to orchestrate every conversation.</h1>
            <p>
              Access your workspaces, sync with copilots, and keep customers delighted. Reconnect in
              seconds.
            </p>
          </div>

          <form className="auth__form" onSubmit={handleSubmit} noValidate>
            {error ? <p className="auth__error">{error}</p> : null}

            <label htmlFor="login-email">Email address</label>
            <div className="auth__input">
              <FiMail aria-hidden="true" />
              <input
                id="login-email"
                name="email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <label htmlFor="login-password">Password</label>
            <div className="auth__input">
              <FiLock aria-hidden="true" />
              <input
                id="login-password"
                name="password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth__actions">
              <Link to="/reset" className="btn btn--link">
                Forgot password?
              </Link>
              <button type="submit" className="btn btn--primary btn--large" disabled={loading}>
                {loading ? 'Signing in…' : 'Sign in'}
                {!loading ? <FiArrowRight aria-hidden="true" /> : null}
              </button>
            </div>
          </form>

          <p className="auth__switch">
            New to Chatsapp? <Link to="/signup">Create an account</Link>
          </p>
        </section>

        <aside className="auth__aside">
          <div className="auth__highlight">
            <h2>High-trust collaboration</h2>
            <p>
              Chatsapp gives your teams a single canvas to coordinate real-time support, operations,
              and product feedback without losing context.
            </p>
          </div>
          <div className="auth__stats">
            <article>
              <strong>4.7h</strong>
              <span>Saved per agent each week</span>
            </article>
            <article>
              <strong>98%</strong>
              <span>Customer satisfaction uplift</span>
            </article>
          </div>
        </aside>
      </main>
    </div>
  )
}

export default Login

