export default function MarketAnalysis() {

  const data = [
    {
      label: "Demand",
      value: 90,
    },
    {
      label: "Competition",
      value: 45,
    },
    {
      label: "Profitability",
      value: 88,
    },
    {
      label: "Growth",
      value: 92,
    },
  ];

  return (
    <div className="glass-card p-8">

      <h2 className="text-2xl font-bold mb-6">
        Market Analysis
      </h2>

      {data.map((item) => (
        <div
          key={item.label}
          className="mb-5"
        >

          <div className="flex justify-between">

            <span>
              {item.label}
            </span>

            <span>
              {item.value}%
            </span>

          </div>

          <div className="h-3 bg-slate-800 rounded-full mt-2">

            <div
              className="h-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600"
              style={{
                width: `${item.value}%`,
              }}
            />

          </div>

        </div>
      ))}

    </div>
  );
}