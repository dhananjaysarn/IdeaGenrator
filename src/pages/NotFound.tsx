import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex justify-center items-center">

      <div className="text-center">

        <h1 className="text-8xl font-black glow-text">
          404
        </h1>

        <p className="mt-4 text-slate-400">
          Page Not Found
        </p>

        <Link
          to="/"
          className="inline-block mt-8 glass-card px-8 py-4"
        >
          Back Home
        </Link>

      </div>

    </div>
  );
}