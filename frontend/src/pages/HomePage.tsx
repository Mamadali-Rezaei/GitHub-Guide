import { AppShell } from '../components/AppShell'

export function HomePage() {
  return (
    <AppShell>
      <section className="welcome-panel" aria-labelledby="welcome-title">
        <p className="welcome-panel__eyebrow">راهنمای Git و GitHub</p>
        <h1 id="welcome-title">پایهٔ فرانت‌اند آماده است</h1>
        <p className="welcome-panel__description">
          این برنامه با React و Vite راه‌اندازی شده و برای توسعهٔ رابط فارسی و
          راست‌چین آماده است.
        </p>
      </section>
    </AppShell>
  )
}
