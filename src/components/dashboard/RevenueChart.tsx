export default function RevenueChart() {

  const months = [
    20,
    35,
    50,
    70,
    90,
    120,
  ];

  return (
    <div className="glass-card p-8">

      <h2 className="text-2xl font-bold mb-6">
        Revenue Forecast
      </h2>

      <div className="flex items-end gap-4 h-64">

        {months.map(
          (height, index) => (
            <div
              key={index}
              className="flex-1 bg-gradient-to-t from-purple-600 to-cyan-400 rounded-t-xl"
              style={{
                height:
                  `${height}px`,
              }}
            />
          )
        )}

      </div>

    </div>
  );
}