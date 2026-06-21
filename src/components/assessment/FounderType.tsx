interface Props {
  founderType: string;
}

export default function FounderType({
  founderType,
}: Props) {
  return (
    <div className="glass-card p-6">

      <h2 className="text-2xl font-bold mb-3">
        Founder DNA
      </h2>

      <p className="text-cyan-400 text-xl">
        {founderType}
      </p>

    </div>
  );
}