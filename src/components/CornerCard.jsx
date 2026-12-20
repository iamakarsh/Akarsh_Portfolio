export default function CornerCard({ children, active = false, className = '' }) {
  return (
    <div
      className={`relative rounded-xl border border-dashed p-6 transition ${
        active
          ? 'border-neon/60 bg-surface'
          : 'border-zinc-700 bg-surface/60 hover:border-zinc-500'
      } ${className}`}
    >
      {/* Four corner L-brackets */}
      <span className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-neon/80" />
      <span className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-neon/80" />
      <span className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-neon/80" />
      <span className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-neon/80" />
      {children}
    </div>
  );
}
