// Temporary stub for workspace tabs not yet implemented. Each is replaced by
// its real implementation in task order (T055 onward).
export function TabStub({ name }: { name: string }) {
  return (
    <div className="rounded-md border border-border bg-white p-10 text-center text-sm text-text-secondary shadow-card">
      {name} - coming next.
    </div>
  );
}
