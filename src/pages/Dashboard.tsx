import ScoreCard from "../components/dashboard/ScoreCard";
import StartupCard from "../components/dashboard/StartupCard";

export default function Dashboard() {

  const data =
    JSON.parse(
      localStorage.getItem("founderData") || "{}"
    );

  return (
    <div className="min-h-screen px-8 py-10">

      <h1 className="text-5xl font-bold glow-text">
        Dashboard
      </h1>

      <p className="mt-3 text-slate-400">
        Personalized Startup Analysis
      </p>

      <div className="grid md:grid-cols-4 gap-6 mt-10">

        <ScoreCard
          title="Market Demand"
          score={91}
        />

        <ScoreCard
          title="Profitability"
          score={87}
        />

        <ScoreCard
          title="Scalability"
          score={94}
        />

        <ScoreCard
          title="Competition"
          score={55}
        />

      </div>

      <div className="mt-10">

        <StartupCard
          name="NovaHire"
          industry={data.interest || "Technology"}
          revenue="Subscription Model"
        />

      </div>

    </div>
  );
}