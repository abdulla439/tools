export function AdSlot({ label = "Advertisement", className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 text-xs text-muted-foreground py-6 ${className}`}>
      {label}
    </div>
  );
}
