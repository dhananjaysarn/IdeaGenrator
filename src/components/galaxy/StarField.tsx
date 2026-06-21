export default function StarField() {
  return (
    <div className="absolute inset-0 overflow-hidden">

      {[...Array(150)].map((_, index) => (
        <span
          key={index}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            width: `${Math.random() * 3}px`,
            height: `${Math.random() * 3}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random(),
          }}
        />
      ))}

    </div>
  );
}