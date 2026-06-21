interface Props {
  name: string;
  industry: string;
  revenue: string;
}

export default function StartupCard({
  name,
  industry,
  revenue,
}: Props) {
  return (
    <div className="glass-card p-8">

      <h2 className="text-3xl font-bold">
        {name}
      </h2>

      <p className="mt-3 text-slate-400">
        Industry: {industry}
      </p>

      <p className="mt-2 text-cyan-400">
        Revenue: {revenue}
      </p>

    </div>
  );
}