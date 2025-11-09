import { Link } from 'react-router-dom'

function renderLink(link, index) {
  if (link.to) {
    return (
      <Link key={`${link.label}-${index}`} to={link.to}>
        {link.label}
      </Link>
    )
  }

  return (
    <a key={`${link.label}-${index}`} href={link.href}>
      {link.label}
    </a>
  )
}

function Navbar({
  links = [],
  cta = [],
  theme = 'light',
  showBeta = true,
  sticky = true,
}) {
  const navClass = [
    'hero__nav',
    'navbar',
    sticky ? 'navbar--sticky' : '',
    theme === 'dark' ? 'navbar--dark' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <nav className={navClass}>
      <Link to="/" className="brand">
        <span className="brand__mark">Chatsapp</span>
        {showBeta ? <span className="brand__beta">Platform Preview</span> : null}
      </Link>
      <ul className="nav__links">
        {links.map((link, index) => (
          <li key={`${link.label}-${index}`}>{renderLink(link, index)}</li>
        ))}
      </ul>
      {cta.length ? <div className="nav__cta">{cta.map((action) => action)}</div> : null}
    </nav>
  )
}

export default Navbar

