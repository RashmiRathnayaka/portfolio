import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <main className="case">
      <div className="container notfound">
        <span className="mono-label accent">404</span>
        <h1>Page not found</h1>
        <p className="muted">The page you’re looking for doesn’t exist.</p>
        <Link className="btn btn--primary" to="/">
          Back to home
        </Link>
      </div>
    </main>
  );
}
