import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import Features from "../components/home/Features";
import Testimonials from "../components/home/Testimonials";
import CTA from "../components/home/CTA";

export default function Home() {
  return (
    <main className="overflow-hidden">

      {/* Hero Section */}
      <Hero />

      {/* Statistics */}
      <Stats />

      {/* Features */}
      <Features />

      {/* Testimonials */}
      <Testimonials />

      {/* Call To Action */}
      <CTA />

    </main>
  );
}