export default function Stats() {
  const stats = [
    {
      number: "1000+",
      title: "Startup Ideas",
    },
    {
      number: "50+",
      title: "Industries",
    },
    {
      number: "95%",
      title: "Success Score",
    },
    {
      number: "25K+",
      title: "Founders",
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-4 gap-6">

          {stats.map((item) => (
            <div
              key={item.title}
              className="glass-card p-8 text-center"
            >
              <h2 className="text-5xl font-black glow-text">
                {item.number}
              </h2>

              <p className="mt-4 text-slate-400">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}