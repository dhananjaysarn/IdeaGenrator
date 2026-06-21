export default function AuroraGlow() {
  return (
    <>
      <div
        className="
        absolute
        top-[-200px]
        left-[-100px]
        w-[700px]
        h-[700px]
        rounded-full
        bg-purple-600/30
        blur-[180px]
      "
      />

      <div
        className="
        absolute
        bottom-[-200px]
        right-[-100px]
        w-[700px]
        h-[700px]
        rounded-full
        bg-cyan-500/20
        blur-[180px]
      "
      />

      <div
        className="
        absolute
        top-[40%]
        left-[40%]
        w-[500px]
        h-[500px]
        rounded-full
        bg-violet-500/20
        blur-[150px]
      "
      />
    </>
  );
}