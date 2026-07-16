const STACK = [
  { name: 'React', desc: 'Component-based UI library' },
  { name: 'Create React App', desc: 'Zero-config build tooling' },
  { name: 'Jest', desc: 'Testing framework' },
  { name: 'GitHub Pages', desc: 'Static hosting' },
];

function About() {
  return (
    <>
      <section className="px-6 pb-2 pt-16 text-center">
        <div className="mx-auto max-w-xl">
          <span className="mb-6 inline-block rounded-full border border-blue-500/50 bg-blue-500/10 px-3.5 py-1.5 text-[13px] font-semibold tracking-wide text-blue-600 dark:text-blue-400">
            About
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            A small, honest{' '}
            <span className="bg-gradient-to-br from-blue-600 to-cyan-400 bg-clip-text text-transparent">
              demo app
            </span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed">
            This page is rendered by React Router without a full page
            reload. The URL changes, but nothing is re-fetched from the
            server.
          </p>
        </div>
      </section>

      <section className="px-6 py-[72px]">
        <div className="mx-auto flex max-w-5xl flex-col gap-5">
          <div className="rounded-xl border border-zinc-200 bg-white p-7 text-left dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="mb-3 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              What this is
            </h2>
            <p className="leading-relaxed">
              This site is a static single-page application. There's no
              server, no database, and no API calls. Every page you can
              navigate to is rendered entirely in the browser, and the whole
              thing is deployed as static files on GitHub Pages.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-7 text-left dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="mb-3 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              Stack
            </h2>
            <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STACK.map((item) => (
                <div
                  className="rounded-[10px] border border-zinc-200 p-4 dark:border-zinc-800"
                  key={item.name}
                >
                  <strong className="mb-1 block text-zinc-900 dark:text-zinc-50">
                    {item.name}
                  </strong>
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
