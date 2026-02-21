export default function FireLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 blur-xl bg-fire-orange/50 animate-pulse-glow rounded-full" />
      <img
        src="/assets/generated/fire-logo.dim_256x256.png"
        alt="Fire Logo"
        className="relative z-10 w-full h-full object-contain animate-fire-flicker drop-shadow-[0_0_30px_rgba(255,107,0,0.8)]"
      />
    </div>
  );
}
