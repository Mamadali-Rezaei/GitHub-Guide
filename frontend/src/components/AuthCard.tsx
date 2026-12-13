import type { PropsWithChildren } from 'react'
import { NavLink } from 'react-router-dom'
import { AppShell } from './AppShell'

interface AuthCardProps extends PropsWithChildren {
  title: string
  description: string
  notice?: string
}

export function AuthCard({ title, description, notice, children }: AuthCardProps) {
  return (
    <AppShell>
      <section className="auth-card" aria-labelledby="auth-title">
        <nav className="auth-tabs" aria-label="ورود و ثبت‌نام">
          <NavLink to="/login">ورود</NavLink>
          <NavLink to="/register">ثبت‌نام</NavLink>
        </nav>
        <header className="auth-card__header">
          <h1 id="auth-title">{title}</h1>
          <p>{description}</p>
        </header>
        {notice && <p className="form-notice" role="status">{notice}</p>}
        {children}
      </section>
    </AppShell>
  )
}
