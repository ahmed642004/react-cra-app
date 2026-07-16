const STACK = [
  { name: 'React', desc: 'Component-based UI library' },
  { name: 'Create React App', desc: 'Zero-config build tooling' },
  { name: 'Jest', desc: 'Testing framework' },
  { name: 'GitHub Pages', desc: 'Static hosting' },
];

function About() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">About</span>
          <h1>
            A small, honest <span className="gradient-text">demo app</span>
          </h1>
          <p className="lead">
            This page is rendered by React Router without a full page
            reload. The URL changes, but nothing is re-fetched from the
            server.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="card">
            <h2>What this is</h2>
            <p>
              This site is a static single-page application. There's no
              server, no database, and no API calls. Every page you can
              navigate to is rendered entirely in the browser, and the whole
              thing is deployed as static files on GitHub Pages.
            </p>
          </div>

          <div className="card">
            <h2>Stack</h2>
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
    </>
  );
}

export default About;
