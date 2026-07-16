import { Link } from 'react-router-dom';

const REPO_URL = 'https://github.com/ahmed642004/react-cra-app';

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">React + Create React App</span>
          <h1>
            Build fast.
            <br />
            <span className="gradient-text">Ship faster.</span>
          </h1>
          <p className="lead">
            A minimal, static single-page app scaffolded with Create React
            App, with zero-config tooling and no backend to manage.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub
            </a>
            <Link className="btn btn-secondary" to="/about">
              Learn more
            </Link>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <div className="cta-band">
            <h2>Ready to explore the code?</h2>
            <p>
              Clone the repo, run <code>npm install</code> and{' '}
              <code>npm start</code> to get started in seconds.
            </p>
            <a
              className="btn btn-primary"
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get the source
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
