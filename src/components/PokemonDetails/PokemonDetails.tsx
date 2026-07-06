"use client";

import PokemonDetailsContent from "./PokemonDetailsContent";

type PokemonDetailsProps = {
  selectedPokemonId: string;
};

export default function PokemonDetails({
  selectedPokemonId,
}: PokemonDetailsProps) {
  if (!selectedPokemonId) {
    return (
      <section className="flex h-full items-center justify-center bg-slate-50 p-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            Select a Pokémon
          </h2>

          <p className="mt-2 text-slate-500">
            Choose one from the sidebar to view its details.
          </p>
        </div>
      </section>
    );
  }

  return <PokemonDetailsContent selectedPokemonId={selectedPokemonId} />;
}
