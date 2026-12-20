
const features = [
  {
    number: "01",
    title: "Model intelligence",
    description:
      "Find cheaper AI models that match your workload and quality requirements.",
    icon: "◈",
  },
  {
    number: "02",
    title: "Smart cost analysis",
    description:
      "Understand where your API budget goes and discover hidden opportunities to save.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Actionable insights",
    description:
      "Get practical recommendations for caching, batching and intelligent model routing.",
    icon: "⌘",
  },
];

const steps = [
  ["01", "Describe your workload", "Tell us which models you use and how much traffic you handle."],
  ["02", "Analyse your spending", "Our deterministic engine calculates your current and optimised costs."],
  ["03", "Discover your savings", "Get model recommendations and a clear monthly savings report."],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080D18] text-white">
      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400 text-xl font-black text-[#08130F]">
            T
          </div>
          <span className="text-xl font-bold tracking-tight">
            token<span className="text-emerald-400">wise</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 text-sm text-slate-400 md:flex">
          <a href="#features" className="transition hover:text-white">Features</a>
          <a href="#how-it-works" className="transition hover:text-white">How it works</a>
          <a href="#about" className="transition hover:text-white">About</a>
        </div>

        <a
          href="#analyzer"
          className="rounded-lg bg-emerald-400 px-5 py-3 text-sm font-bold text-[#08130F] transition hover:bg-emerald-300"
        >
          Analyse costs ↗
        </a>
      </nav>

      {/* Hero */}
      <section className="relative mx-auto grid max-w-7xl gap-16 px-6 pb-24 pt-20 lg:grid-cols-2 lg:items-center lg:px-10 lg:pt-28">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />

        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            INTELLIGENT LLM COST OPTIMIZATION
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Your AI shouldn't cost a
            <span className="text-emerald-400"> fortune.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            Discover smarter AI models, eliminate unnecessary API spending,
            and get more value from every token you use.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#analyzer"
              className="rounded-xl bg-emerald-400 px-7 py-4 font-bold text-[#08130F] shadow-lg shadow-emerald-500/10 transition hover:-translate-y-1 hover:bg-emerald-300"
            >
              Calculate my savings →
            </a>
            <a
              href="#how-it-works"
              className="rounded-xl border border-white/10 px-7 py-4 font-semibold text-white transition hover:border-emerald-400/50"
            >
              See how it works
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-7 text-sm text-slate-500">
            <span>✓ Free to use</span>
            <span>✓ No login required</span>
            <span>✓ Instant analysis</span>
          </div>
        </div>

        {/* Dashboard preview */}
        <div className="relative z-10">
          <div className="absolute inset-0 rounded-3xl bg-emerald-400/10 blur-3xl" />

          <div className="relative rounded-2xl border border-white/10 bg-[#101827] p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-sm text-slate-400">Optimization overview</p>
                <h2 className="mt-1 text-lg font-semibold">Your AI spending</h2>
              </div>
              <span className="rounded-lg bg-emerald-400/10 px-3 py-2 text-xs text-emerald-300">
                SAMPLE DATA
              </span>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/5 bg-[#151F30] p-4">
                <p className="text-xs text-slate-400">Current monthly cost</p>
                <p className="mt-3 text-3xl font-bold">$2,400</p>
                <p className="mt-2 text-xs text-slate-500">Before optimization</p>
              </div>

              <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4">
                <p className="text-xs text-emerald-300">Potential savings</p>
                <p className="mt-3 text-3xl font-bold text-emerald-400">$1,080</p>
                <p className="mt-2 text-xs text-slate-400">Illustrative estimate</p>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Monthly cost comparison</span>
                <span className="text-emerald-400">45% less*</span>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-slate-300">Current spending</span>
                    <span>$2,400</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/5">
                    <div className="h-full w-full rounded-full bg-slate-500" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-slate-300">Optimized spending</span>
                    <span className="text-emerald-400">$1,320</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/5">
                    <div className="h-full w-[55%] rounded-full bg-emerald-400" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-emerald-400/10 bg-emerald-400/5 p-4">
              <p className="text-xs text-slate-400">Potential annual savings</p>
              <p className="mt-1 text-2xl font-bold text-emerald-400">$12,960</p>
              <p className="mt-1 text-xs text-slate-500">Illustrative figures, not actual customer results.</p>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-slate-600">
            *Sample dashboard preview for demonstration only.
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-white/5 bg-[#0B1220] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-400">
              WHAT TOKENWISE DOES
            </p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
              Smarter spending starts with better decisions.
            </h2>
            <p className="mt-5 leading-7 text-slate-400">
              Get a clearer picture of your AI infrastructure costs and
              discover practical ways to optimize them.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="group rounded-2xl border border-white/10 bg-[#101827] p-8 transition hover:-translate-y-2 hover:border-emerald-400/40"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl text-emerald-400">{feature.icon}</span>
                  <span className="text-sm text-slate-600">{feature.number}</span>
                </div>
                <h3 className="mt-9 text-xl font-bold">{feature.title}</h3>
                <p className="mt-4 leading-7 text-slate-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-emerald-400">
              SIMPLE PROCESS
            </p>
            <h2 className="mt-5 text-3xl font-bold sm:text-5xl">
              Three steps to smarter AI spending.
            </h2>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {steps.map(([number, title, description]) => (
              <div key={number} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-xl font-bold text-emerald-400">
                  {number}
                </div>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-7 text-slate-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="analyzer" className="px-6 pb-24 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#112D2A] to-[#101827] px-7 py-16 text-center sm:px-16">
          <p className="text-sm font-bold tracking-[0.2em] text-emerald-400">
            YOUR NEXT STEP
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold sm:text-5xl">
            Ready to make every AI token count?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
            Start with your existing AI workload and discover where your
            money could be better spent.
          </p>
          <a
            href="/analyze"
            className="mt-9 inline-block rounded-xl bg-emerald-400 px-8 py-4 font-bold text-[#08130F] transition hover:bg-emerald-300"
          >
            Start free analysis →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="border-t border-white/10 px-6 py-9 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-sm text-slate-500 sm:flex-row">
          <p>
            <span className="font-bold text-white">tokenwise</span> — Make
            every token count.
          </p>
          <p>Independent cost estimates. Actual pricing may vary.</p>
          <p>© 2026 TokenWise. Built for smarter AI spending.</p>
        </div>
      </footer>
    </main>
  );
}
