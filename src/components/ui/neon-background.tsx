export function NeonBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-grid-pattern bg-[length:48px_48px] opacity-40" />
      <div className="absolute -left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="absolute -right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-[100px]" />
      <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-pink-500/8 blur-[80px]" />
    </div>
  );
}
