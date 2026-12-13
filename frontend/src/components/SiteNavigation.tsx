import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from './useAuth'

export function SiteNavigation() {
  const { session, logout } = useAuth()
  const [logoutMessage, setLogoutMessage] = useState<string | null>(null)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  async function handleLogout() {
    setIsLoggingOut(true)
    setLogoutMessage(null)
    try {
      setLogoutMessage(await logout())
    } finally {
      setIsLoggingOut(false)
    }
  }

  const fullName = session
    ? `${session.user.first_name} ${session.user.last_name}`.trim() || session.user.username
    : null

  return (
    <header className="site-header">
      <Link className="site-header__brand" to="/">
        راهنمای Git و GitHub
      </Link>
      <nav className="site-header__nav" aria-label="ناوبری اصلی">
        <Link to="/">صفحهٔ اصلی</Link>
        {session ? (
          <div className="site-header__account">
            <span className="site-header__name">{fullName}</span>
            <button type="button" onClick={handleLogout} disabled={isLoggingOut}>
              {isLoggingOut ? 'در حال خروج...' : 'خروج'}
            </button>
          </div>
        ) : (
          <>
            <NavLink to="/login">ورود</NavLink>
            <NavLink to="/register">ثبت‌نام</NavLink>
          </>
        )}
      </nav>
      {logoutMessage && <p className="site-header__message" role="status">{logoutMessage}</p>}
    </header>
  )
}
