export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-3 text-[11px] md:text-[13px] font-medium text-gold tracking-[0.2em] uppercase">
      <span className="w-8 h-[1px] bg-gold/40" />
      {children}
    </span>
  );
}
