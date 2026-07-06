"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { fetchQuery, useLazyLoadQuery, useRelayEnvironment } from "react-relay";
import { PokemonListQuery } from "@/graphql/PokemonListQuery";

const PAGE_SIZE = 20;

type PokemonListQueryData = {
  readonly pokemon: ReadonlyArray<{
    readonly id: string;
    readonly name: string;
  }>;
};

export function useInfinitePokemon() {
  const environment = useRelayEnvironment();
  const firstPage = useLazyLoadQuery<PokemonListQueryData>(PokemonListQuery, {
    limit: PAGE_SIZE,
    offset: 0,
  });

  const [pokemons, setPokemons] = useState(firstPage.pokemon);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(
    firstPage.pokemon.length === PAGE_SIZE,
  );

  const loaderRef = useRef<HTMLDivElement | null>(null);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetchQuery<PokemonListQuery>(
        environment,
        PokemonListQuery,
        {
          limit: PAGE_SIZE,
          offset: pokemons.length,
        },
      ).toPromise();

      if (!response) {
        throw new Error("Unable to load more Pokémon.");
      }

      setPokemons((prev) => [...prev, ...response.pokemon]);

      if (response.pokemon.length < PAGE_SIZE) {
        setHasMore(false);
      } else {
        setHasMore(true);
      }
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [environment, pokemons.length, loading, hasMore]);

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadMore();
        }
      },
      {
        rootMargin: "200px",
        threshold: 0.1,
      },
    );

    observer.observe(loader);

    return () => observer.disconnect();
  }, [loadMore]);

  return {
    pokemons,
    loading,
    hasMore,
    error,
    loaderRef,
    loadMore,
  };
}
