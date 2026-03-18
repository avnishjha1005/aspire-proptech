export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]" aria-label="Loading page">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-gold/20 border-t-gold rounded-full animate-spin" />
        <span className="text-sm text-muted tracking-wider uppercase">Loading</span>
      </div>
    </div>
  );
}
