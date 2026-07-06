import { DetailsSkeleton } from "@/components/skeleton/DetailsSkeleton";
import { SidebarSkeleton } from "@/components/skeleton/SideBarSkeleton";

export default function Loading() {
  return (
    <div className="flex h-screen items-center justify-center overflow-hidden bg-slate-100 p-6">
      <main className="h-full w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid h-full grid-cols-1 overflow-hidden md:grid-cols-[320px_1fr]">
          <SidebarSkeleton />
          <DetailsSkeleton />
        </div>
      </main>
    </div>
  );
}
