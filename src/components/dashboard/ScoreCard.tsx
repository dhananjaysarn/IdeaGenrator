interface Props {
  title: string;
  score: number;
}

export default function ScoreCard({
  title,
  score,
}: Props) {
  return (
    <div className="glass-card p-6 text-center">

      <h3 className="text-slate-400">
        {title}
      </h3>

      <h2 className="text-5xl font-bold mt-4 glow-text">
        {score}%
      </h2>

    </div>
  );
}