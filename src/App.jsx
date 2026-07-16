import { NavLink, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Features from './pages/Features';
import About from './pages/About';
import NotFound from './pages/NotFound';

const navLinkClass = ({ isActive }) =>
  `rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-blue-500/10 text-zinc-900 dark:text-zinc-50'
      : 'text-zinc-600 hover:bg-blue-500/10 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50'
  }`;

function App() {
  return (
    <div className="flex min-h-svh flex-col bg-white text-zinc-600 dark:bg-zinc-950 dark:text-zinc-400">
      <nav className="sticky top-0 z-10 border-b border-zinc-200 bg-white/85 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/85">
        <div className="mx-auto flex h-[68px] max-w-5xl items-center justify-between px-6">
          <NavLink
            to="/"
            className="flex items-center gap-2 text-lg font-bold text-zinc-900 no-underline dark:text-zinc-50"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-gradient-to-br from-blue-600 to-cyan-400" />
            Aurora
          </NavLink>
          <div className="flex items-center gap-1">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/features" className={navLinkClass}>
              Features
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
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

      <footer className="mt-auto border-t border-zinc-200 py-12 dark:border-zinc-800">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex flex-wrap justify-between gap-8">
            <div>
              <NavLink
                to="/"
                className="flex items-center gap-2 text-lg font-bold text-zinc-900 no-underline dark:text-zinc-50"
              >
                <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-gradient-to-br from-blue-600 to-cyan-400" />
                Aurora
              </NavLink>
              <p className="mt-2.5 max-w-[280px] text-sm">
                A minimal static single-page app built with React and
                Create React App, deployed on GitHub Pages.
              </p>
            </div>
            <div className="flex flex-wrap gap-14">
              <div>
                <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  Navigate
                </h3>
                <div className="flex flex-col gap-1">
                  <NavLink to="/" className="py-1 text-sm no-underline hover:text-zinc-900 dark:hover:text-zinc-50">
                    Home
                  </NavLink>
                  <NavLink to="/features" className="py-1 text-sm no-underline hover:text-zinc-900 dark:hover:text-zinc-50">
                    Features
                  </NavLink>
                  <NavLink to="/about" className="py-1 text-sm no-underline hover:text-zinc-900 dark:hover:text-zinc-50">
                    About
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-zinc-200 pt-5 text-center text-sm dark:border-zinc-800">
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
