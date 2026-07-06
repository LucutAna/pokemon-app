"use client";

import PokemonListItem from "./PokemonListItem";
import { useInfinitePokemon } from "@/hooks/useInfinitePokemon";

type PokemonListProps = {
  selectedPokemonId: string | null;
  onSelectPokemon: (id: string) => void;
};

export default function PokemonList({
  selectedPokemonId,
  onSelectPokemon,
}: PokemonListProps) {
  const { pokemons, loading, hasMore, loaderRef, error, loadMore } =
    useInfinitePokemon();

  return (
    <div className="overflow-y-auto h-full">
      {error && (
        <div className="flex flex-col items-center gap-2 py-4">
          <span className="text-sm text-red-500">
            Failed to load more Pokémon.
          </span>

          <button
            onClick={loadMore}
            className="rounded bg-zinc-800 px-3 py-1 text-white"
          >
            Retry
          </button>
        </div>
      )}
      {pokemons.map((pokemon) => (
        <PokemonListItem
          key={pokemon.id}
          pokemon={pokemon}
          isActive={pokemon.id === selectedPokemonId}
          onSelectPokemon={onSelectPokemon}
        />
      ))}

      <div ref={loaderRef} className="flex h-12 items-center justify-center">
        {loading && (
          <span className="text-sm text-zinc-500">Loading more Pokémon...</span>
        )}
      </div>
      {!hasMore && (
        <div className="py-4 text-center text-sm text-zinc-400">
          End of the list.
        </div>
      )}
    </div>
  );
}
