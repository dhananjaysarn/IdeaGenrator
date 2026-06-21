export default function StartupDetails() {

  return (
    <div className="min-h-screen px-8 py-10">

      <h1 className="text-6xl glow-text font-black">
        NovaHire
      </h1>

      <div className="grid md:grid-cols-2 gap-8 mt-10">

        <div className="glass-card p-6">
          <h2 className="text-2xl font-bold">
            Target Audience
          </h2>

          <p className="mt-4 text-slate-400">
            Small and Medium Businesses
          </p>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-2xl font-bold">
            Revenue Model
          </h2>

          <p className="mt-4 text-slate-400">
            Monthly Subscription
          </p>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-2xl font-bold">
            MVP Features
          </h2>

          <ul className="mt-4 space-y-2">
            <li>Resume Screening</li>
            <li>Interview Scheduling</li>
            <li>Analytics Dashboard</li>
          </ul>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-2xl font-bold">
            Launch Plan
          </h2>

          <ul className="mt-4 space-y-2">
            <li>Research</li>
            <li>MVP Build</li>
            <li>Beta Testing</li>
            <li>Launch</li>
          </ul>
        </div>

      </div>

    </div>
  );
}