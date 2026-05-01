import { Link } from 'react-router-dom'

export function LandingPage() {
  return (
    <div className="page page--centered">
      <div className="stack">
        <h1 className="title">Welcome</h1>
        <p className="lede">A clean place to sign in and go to your dashboard.</p>
        <div className="row">
          <Link className="button button--primary" to="/login">
            Log in
          </Link>
        </div>
      </div>
    </div>
  )
}
