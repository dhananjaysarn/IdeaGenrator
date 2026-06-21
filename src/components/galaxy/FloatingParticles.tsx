export default function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden">

      {[...Array(30)].map((_, index) => (
        <div
          key={index}
          className="absolute w-2 h-2 bg-cyan-400 rounded-full float"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}

    </div>
  );
}