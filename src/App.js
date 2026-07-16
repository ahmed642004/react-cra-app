import { NavLink, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Features from './pages/Features';
import About from './pages/About';
import NotFound from './pages/NotFound';
import './App.css';

const REPO_URL = 'https://github.com/ahmed642004/react-cra-app';

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="container">
          <NavLink to="/" className="brand">
            <span className="brand-mark" />
            Aurora
          </NavLink>
          <div className="nav-links">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/features">Features</NavLink>
            <NavLink to="/about">About</NavLink>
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
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <NavLink to="/" className="brand">
                <span className="brand-mark" />
                Aurora
              </NavLink>
              <p>
                A minimal static single-page app built with React and
                Create React App, deployed on GitHub Pages.
              </p>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h3>Navigate</h3>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/features">Features</NavLink>
                <NavLink to="/about">About</NavLink>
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
