"use client";

import { Suspense, useState, useCallback } from "react";
import PokemonDetails from "./PokemonDetails/PokemonDetails";
import PokemonSidebar from "./PokemonSidebar";
import { SidebarSkeleton } from "./skeleton/SideBarSkeleton";
import { DetailsSkeleton } from "./skeleton/DetailsSkeleton";

export default function PokemonBrowser() {
  const [selectedPokemonId, setSelectedPokemonId] = useState("");

  const handleSelectPokemon = useCallback((id: string) => {
    setSelectedPokemonId(id);
  }, []);

  return (
    <div className="grid h-full grid-cols-1 md:grid-cols-[320px_1fr] overflow-hidden">
      <Suspense fallback={<SidebarSkeleton />}>
        <PokemonSidebar
          selectedPokemonId={selectedPokemonId}
          onSelectPokemon={handleSelectPokemon}
        />
      </Suspense>
      <Suspense fallback={<DetailsSkeleton />}>
        <PokemonDetails selectedPokemonId={selectedPokemonId} />
      </Suspense>
    </div>
  );
}
