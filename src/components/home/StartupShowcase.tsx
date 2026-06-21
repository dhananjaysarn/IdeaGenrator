const startups = [
  {
    name: "NovaHire",
    industry: "HR Tech",
    score: 92,
  },
  {
    name: "SkillBridge",
    industry: "Education",
    score: 88,
  },
  {
    name: "FinanceFlow",
    industry: "Finance",
    score: 90,
  },
  {
    name: "MediConnect",
    industry: "Healthcare",
    score: 95,
  },
  {
    name: "GameVerse",
    industry: "Gaming",
    score: 85,
  },
  {
    name: "TravelMate",
    industry: "Travel",
    score: 91,
  },
];

export default function StartupShowcase() {
  return (
    <section className="py-32 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-6xl font-black text-center glow-text mb-20">
          Startup Showcase
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {startups.map((startup) => (
            <div
              key={startup.name}
              className="glass-card p-8 hover:scale-105 transition-all"
            >

              <h3 className="text-3xl font-bold">
                {startup.name}
              </h3>

              <p className="mt-3 text-slate-400">
                {startup.industry}
              </p>

              <p className="mt-6 text-cyan-400 text-xl">
                Potential Score:
                {" "}
                {startup.score}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}