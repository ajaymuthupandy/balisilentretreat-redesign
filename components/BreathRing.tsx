export default function BreathRing({ className = "" }: { className?: string }) {
  return (
    <div className={`relative grid aspect-square place-items-center ${className}`} aria-hidden>
      <span className="breath absolute inset-0 rounded-full border border-white/75" />
      <span className="breath-2 absolute inset-[14%] rounded-full bg-white/15" />
      <span className="absolute inset-[44%] rounded-full bg-white/90" />
      <span className="absolute -bottom-9 left-1/2 w-max -translate-x-1/2 text-lg text-white">
        <span className="breath-in">breathe in</span>
        <span className="breath-out absolute inset-0 text-center">breathe out</span>
      </span>
    </div>
  );
}
