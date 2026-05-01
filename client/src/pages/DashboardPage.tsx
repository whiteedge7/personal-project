import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { fetchMe, logout } from '../api'

export function DashboardPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetchMe()
      .then((me) => {
        if (cancelled || !me) return
        setUsername(me.user.username)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  async function onLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="page">
      <header className="topbar">
        <span className="topbar__brand">Dashboard</span>
        <div className="topbar__actions">
          {!loading && username ? (
            <span className="muted" data-testid="dashboard-username">
              {username}
            </span>
          ) : null}
          <button type="button" className="button button--ghost" onClick={onLogout}>
            Log out
          </button>
        </div>
      </header>
      <main className="page__main">
        <h1 className="title title--sm">You are signed in</h1>
        <p className="lede">This is your dashboard. Build from here.</p>
        <p className="muted">
          <Link to="/">Home</Link>
        </p>
      </main>
    </div>
  )
}
