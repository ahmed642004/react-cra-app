import './App.css';

function App() {
  return (
    <div className="page">
      <header>
        <h1>React + Create React App</h1>
        <p className="subtitle">A simple static single-page app</p>
      </header>

      <main>
        <section className="card">
          <h2>About this site</h2>
          <p>
            This is a minimal single-page application built with React using
            Create React App. It has no backend and no routing — just static
            content.
          </p>
        </section>

        <section className="card">
          <h2>Stack</h2>
          <ul>
            <li>React</li>
            <li>Create React App</li>
            <li>Deployed with GitHub Pages</li>
          </ul>
        </section>
      </main>

      <footer>
        <p>Built with React &amp; Create React App</p>
      </footer>
    </div>
  );
}

export default App;
