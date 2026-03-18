export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] md:text-[13px] font-medium text-gold tracking-[0.2em] uppercase">
      {children}
    </span>
  );
}
