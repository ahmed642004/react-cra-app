import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="px-6 py-24 text-center">
      <div className="mx-auto max-w-xl">
        <span className="mb-3 block font-mono text-sm text-blue-600 dark:text-blue-400">
          404
        </span>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
          Page not found
        </h1>
        <p className="mt-4 text-lg leading-relaxed">
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-9 flex items-center justify-center gap-3.5">
          <Link
            className="rounded-lg bg-gradient-to-br from-blue-600 to-cyan-400 px-6 py-3 text-sm font-semibold text-white no-underline shadow-lg transition-transform hover:-translate-y-px"
            to="/"
          >
            Go back home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
