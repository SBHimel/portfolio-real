export default function GlowBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      <div className="absolute inset-0 grid-pattern opacity-35" />
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-secondary/[0.07] blur-[120px]" />
      <div className="absolute top-1/3 -right-32 w-[520px] h-[520px] rounded-full bg-purple-600/[0.08] blur-[140px]" />
    </div>
  );
}
