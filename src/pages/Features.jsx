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
      <section className="px-6 pb-2 pt-16 text-center">
        <div className="mx-auto max-w-xl">
          <span className="mb-6 inline-block rounded-full border border-blue-500/50 bg-blue-500/10 px-3.5 py-1.5 text-[13px] font-semibold tracking-wide text-blue-600 dark:text-blue-400">
            Features
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            Everything you need, nothing you don't
          </h1>
          <p className="mt-4 text-lg leading-relaxed">
            A lean stack for building and shipping a static site quickly.
          </p>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50 px-6 py-[72px] dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div
              className="rounded-xl border border-zinc-200 bg-white p-7 text-left dark:border-zinc-800 dark:bg-zinc-950"
              key={f.title}
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[10px] bg-blue-500/10 text-xl">
                {f.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {f.title}
              </h3>
              <p className="text-[15px] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Features;
