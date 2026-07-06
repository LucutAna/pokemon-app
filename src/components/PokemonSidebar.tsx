"use client";

import PokemonList from "./PokemonList/PokemonList";

type PokemonSidebarProps = {
  selectedPokemonId: string;
  onSelectPokemon: (id: string) => void;
};

export default function PokemonSidebar({
  selectedPokemonId,
  onSelectPokemon,
}: PokemonSidebarProps) {
  return (
    <aside className="flex h-full min-h-0 flex-col border-r border-slate-200 bg-slate-50">
      <div className="border-b border-slate-200 p-4">
        <h1 className="text-xl font-semibold text-slate-900">Pokemon List</h1>
        <p className="text-sm text-slate-600">
          Select a Pokemon to view details.
        </p>
      </div>

      <div className="min-h-0 flex-1">
        <PokemonList
          selectedPokemonId={selectedPokemonId}
          onSelectPokemon={onSelectPokemon}
        />
      </div>
    </aside>
  );
}
