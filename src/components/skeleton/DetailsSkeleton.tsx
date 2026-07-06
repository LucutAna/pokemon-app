export function DetailsSkeleton() {
  return (
    <section className="p-8">
      <div className="max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
        <div className="mt-3 h-9 w-52 animate-pulse rounded bg-slate-200" />

        <div className="mt-6 grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="rounded-lg bg-slate-50 p-3">
              <div className="h-3 w-16 animate-pulse rounded bg-slate-200" />
              <div className="mt-2 h-5 w-20 animate-pulse rounded bg-slate-200" />
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="h-3 w-14 animate-pulse rounded bg-slate-200" />
          <div className="mt-2 flex gap-2">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-7 w-20 animate-pulse rounded-full bg-slate-200"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
