const roadmap = [
  "Idea Validation",
  "Market Research",
  "MVP Development",
  "Beta Launch",
  "Marketing",
  "Scale Business",
];

export default function LaunchRoadmap() {
  return (
    <div className="glass-card p-8">

      <h2 className="text-2xl font-bold mb-6">
        Launch Roadmap
      </h2>

      <div className="space-y-4">

        {roadmap.map(
          (step, index) => (
            <div
              key={index}
              className="flex items-center gap-4"
            >

              <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center">

                {index + 1}

              </div>

              <span>
                {step}
              </span>

            </div>
          )
        )}

      </div>

    </div>
  );
}