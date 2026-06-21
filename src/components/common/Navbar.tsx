import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header
      className="
      fixed
      top-0
      left-0
      right-0
      z-50
      backdrop-blur-xl
      bg-black/20
      border-b
      border-white/10
      "
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        <Link
          to="/"
          className="
          text-2xl
          font-black
          glow-text
          "
        >
          NovaForge AI
        </Link>

        <nav className="flex gap-8">

          <Link to="/">Home</Link>

          <Link to="/assessment">
            Assessment
          </Link>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/about">
            About
          </Link>

        </nav>

        <button
          className="
          px-5
          py-3
          rounded-xl
          bg-gradient-to-r
          from-violet-600
          to-cyan-500
          "
        >
          Get Started
        </button>

      </div>
    </header>
  );
}