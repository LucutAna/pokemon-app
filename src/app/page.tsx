import PokemonBrowser from "@/components/PokemonBrowser";

export default function Home() {
  return (
    <div className="flex h-screen items-center justify-center overflow-hidden bg-slate-100 p-6">
      <main className="h-full w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <PokemonBrowser />
      </main>
    </div>
  );
}
