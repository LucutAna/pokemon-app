export function SidebarSkeleton() {
  return (
    <aside className="flex h-full flex-col border-r border-slate-200 bg-slate-50">
      <div className="border-b border-slate-200 p-4">
        <div className="h-6 w-36 animate-pulse rounded bg-slate-200" />
        <div className="mt-2 h-4 w-48 animate-pulse rounded bg-slate-200" />
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {Array.from({ length: 10 }).map((_, index) => (
          <div key={index} className="mb-2 rounded border border-slate-200 p-3">
            <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
          </div>
        ))}
      </div>
    </aside>
  );
}
