const FEATURES = [
  {
    icon: '🧱',
    title: 'Zero-config tooling',
    desc: 'Create React App bundles Webpack, Babel and ESLint behind a single npm script. No setup required.',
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
    desc: 'Ships as an optimized static bundle that can be hosted anywhere, including GitHub Pages.',
  },
];

function Features() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Features</span>
          <h1>Everything you need, nothing you don't</h1>
          <p className="lead">
            A lean stack for building and shipping a static site quickly.
          </p>
        </div>
      </section>

      <section className="features">
        <div className="container">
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
    </>
  );
}

export default Features;
