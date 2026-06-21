const testimonials = [
  {
    name: "Rahul",
    text:
      "NovaForge helped me validate my startup idea.",
  },
  {
    name: "Aman",
    text:
      "The dashboard feels like a real SaaS product.",
  },
  {
    name: "Priya",
    text:
      "Founder DNA analysis gave me direction.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-6xl font-black text-center glow-text mb-20">
          Success Stories
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="glass-card p-8"
            >

              <p className="text-slate-300 leading-7">
                "{item.text}"
              </p>

              <h4 className="mt-6 font-bold">
                — {item.name}
              </h4>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}