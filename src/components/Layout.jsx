import { Link, useLocation, Outlet } from 'react-router-dom'

export default function Layout() {
  const { pathname } = useLocation()

  return (
    <div className="layout">
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo">
            <span className="logo-main">Martinee</span>
            <span className="logo-badge">LIVE</span>
          </Link>
          <div className="header-sql">
            <span className="sql-text">SELECT winner FROM prizes WHERE event = 'Martinee'</span>
          </div>
          <nav className="header-nav">
            <Link to="/" className={`nav-link${pathname === '/' ? ' active' : ''}`}>
              룰렛
            </Link>
            <Link to="/admin" className={`nav-link${pathname === '/admin' ? ' active' : ''}`}>
              관리자
            </Link>
          </nav>
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
