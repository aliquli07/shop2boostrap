import { Link } from "react-router"

function Header() {
  return (
    <header className="bg-white border-bottom sticky-top">
      <nav className="navbar navbar-expand container py-3">
        <Link className="navbar-brand fw-bold fs-3 text-dark" to="/">Interyer.</Link>
        <ul className="navbar-nav ms-auto gap-2">
          <li className="nav-item">
            <Link className="nav-link text-uppercase fw-semibold" to="/">Catalog</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-uppercase fw-semibold" to="/admin-panel">Admin Panel</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
