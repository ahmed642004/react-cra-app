import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="px-6 pb-24 pt-24 text-center">
      <div className="mx-auto max-w-5xl">
        <span className="mb-6 inline-block rounded-full border border-blue-500/50 bg-blue-500/10 px-3.5 py-1.5 text-[13px] font-semibold tracking-wide text-blue-600 dark:text-blue-400">
          React + Create React App
        </span>
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
          Build fast.
          <br />
          <span className="bg-gradient-to-br from-blue-600 to-cyan-400 bg-clip-text text-transparent">
            Ship faster.
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed">
          A minimal, static single-page app scaffolded with Create React
          App, with zero-config tooling and no backend to manage.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            className="rounded-lg border border-zinc-200 px-6 py-3 text-sm font-semibold text-zinc-900 no-underline transition-transform hover:-translate-y-px hover:bg-blue-500/10 dark:border-zinc-700 dark:text-zinc-50"
            to="/about"
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;
