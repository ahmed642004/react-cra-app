import './App.css';

const REPO_URL = 'https://github.com/ahmed642004/react-cra-app';

const FEATURES = [
  {
    icon: '🧱',
    title: 'Zero-config tooling',
    desc: 'Create React App bundles Webpack, Babel and ESLint behind a single npm script — no setup required.',
  },
  {
    icon: '⚛️',
    title: 'Component-based UI',
    desc: 'Built with React for reusable, declarative components that are easy to reason about and test.',
  },
  {
    icon: '🧪',
    title: 'Testing built in',
    desc: 'Jest and React Testing Library are wired up out of the box, ready for npm test.',
  },
  {
    icon: '📦',
    title: 'Production-ready build',
    desc: "Ships as an optimized static bundle that can be hosted anywhere, including GitHub Pages.",
  },
];

const STACK = [
  { name: 'React', desc: 'Component-based UI library' },
  { name: 'Create React App', desc: 'Zero-config build tooling' },
  { name: 'Jest', desc: 'Testing framework' },
  { name: 'GitHub Pages', desc: 'Static hosting' },
];

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="container">
          <a href="#home" className="brand">
            <span className="brand-mark" />
            Aurora
          </a>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a
              className="btn btn-primary"
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </nav>

      <main>
        <section id="home" className="hero">
          <div className="container">
            <span className="eyebrow">React + Create React App</span>
            <h1>
              Build fast.
              <br />
              <span className="gradient-text">Ship faster.</span>
            </h1>
            <p className="lead">
              A minimal, static single-page app scaffolded with Create React
              App — zero-config tooling and no backend to manage.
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
              <a className="btn btn-secondary" href="#about">
                Learn more
              </a>
            </div>
          </div>
        </section>

        <section id="features" className="features">
          <div className="container">
            <div className="section-head">
              <h2>Everything you need, nothing you don't</h2>
              <p>
                A lean stack for building and shipping a static site
                quickly.
              </p>
            </div>
            <div className="feature-grid">
              {FEATURES.map((f) => (
                <div className="feature-card" key={f.title}>
                  <div className="feature-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">About</span>
              <h2>A small, honest demo app</h2>
              <p>
                There's no server, no database, and no API calls — this
                whole site is static files rendered in the browser.
              </p>
            </div>

            <div className="card">
              <h3>Stack</h3>
              <div className="stack-grid">
                {STACK.map((item) => (
                  <div className="stack-item" key={item.name}>
                    <strong>{item.name}</strong>
                    <span>{item.desc}</span>
                  </div>
                ))}
              </div>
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
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#home" className="brand">
                <span className="brand-mark" />
                Aurora
              </a>
              <p>
                A minimal static single-page app built with React and
                Create React App, deployed on GitHub Pages.
              </p>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h3>Navigate</h3>
                <a href="#home">Home</a>
                <a href="#features">Features</a>
                <a href="#about">About</a>
              </div>
              <div className="footer-col">
                <h3>Resources</h3>
                <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
                  GitHub Repo
                </a>
                <a
                  href="https://react.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  React Docs
                </a>
                <a
                  href="https://create-react-app.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CRA Docs
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>
              &copy; {new Date().getFullYear()} Aurora. Built with React &amp;
              Create React App.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
