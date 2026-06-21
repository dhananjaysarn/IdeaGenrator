import StarField from "./StarField";
import AuroraGlow from "./AuroraGlow";
import FloatingParticles from "./FloatingParticles";

export default function GalaxyBackground() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">

      <div className="absolute inset-0 bg-[#050816]" />

      <AuroraGlow />

      <FloatingParticles />

      <StarField />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050816]" />

    </div>
  );
}