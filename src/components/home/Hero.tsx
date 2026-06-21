export default function Hero() {
  return (
    <section className="min-h-screen pt-32 px-6 flex items-center relative overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-transparent to-cyan-500/10" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">

        <div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
            🚀 AI Startup Intelligence Platform
          </div>

          <h1 className="mt-8 text-7xl lg:text-8xl font-black leading-tight">
            Build
            <span className="glow-text"> Better</span>
            <br />
            Startups With AI
          </h1>

          <p className="mt-8 text-xl text-slate-400 max-w-xl">
            Discover startup opportunities,
            validate ideas, forecast revenue,
            and launch faster than ever.
          </p>

          <div className="flex gap-4 mt-10">
            <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:scale-105 transition-all">
              Start Free Analysis
            </button>

            <button className="glass-card px-8 py-4 hover:border-cyan-400 transition-all">
              Watch Demo
            </button>
          </div>

        </div>

        <div className="relative">

          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold">
              AI Market Report
            </h2>

            <div className="space-y-6 mt-8">

              <div>
                <div className="flex justify-between">
                  <span>Market Demand</span>
                  <span>92%</span>
                </div>

                <div className="h-2 bg-slate-800 rounded mt-2">
                  <div className="h-full w-[92%] bg-cyan-500 rounded"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between">
                  <span>Scalability</span>
                  <span>95%</span>
                </div>

                <div className="h-2 bg-slate-800 rounded mt-2">
                  <div className="h-full w-[95%] bg-violet-500 rounded"></div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}