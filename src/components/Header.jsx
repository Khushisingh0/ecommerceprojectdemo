import { NavLink } from 'react-router-dom'

function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
    >
      {label}
    </NavLink>
  )
}

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand" aria-label="Ecommerce brand">
          E-Shop
        </div>

        <nav className="nav" aria-label="Primary navigation">
          <NavItem to="/" label="Home" />
          <NavItem to="/services" label="Services" />
          <NavItem to="/contact" label="Contact" />
        </nav>
      </div>
    </header>
  )
}

