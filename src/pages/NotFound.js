import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <span className="code">404</span>
        <h1>Page not found</h1>
        <p className="lead">The page you're looking for doesn't exist.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/">
            Go back home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
