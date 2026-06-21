import {
  Brain,
  Rocket,
  TrendingUp,
  BarChart3,
  Map,
  FileText,
} from "lucide-react";

const features = [
  {
    title: "Founder DNA Analysis",
    icon: Brain,
  },
  {
    title: "Startup Generator",
    icon: Rocket,
  },
  {
    title: "Revenue Forecast",
    icon: TrendingUp,
  },
  {
    title: "Market Analysis",
    icon: BarChart3,
  },
  {
    title: "Launch Roadmap",
    icon: Map,
  },
  {
    title: "Pitch Deck Builder",
    icon: FileText,
  },
];

export default function Features() {
  return (
    <section className="py-32 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-6xl font-black text-center glow-text mb-20">
          Powerful Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature) => {

            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="glass-card p-8 hover:scale-105 transition-all duration-300"
              >

                <Icon
                  size={40}
                  className="text-cyan-400"
                />

                <h3 className="text-2xl font-bold mt-6">
                  {feature.title}
                </h3>

                <p className="mt-4 text-slate-400">
                  Professional startup intelligence
                  tools for founders.
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}