"use client";

import { useLazyLoadQuery } from "react-relay";
import Image from "next/image";
import { PokemonDetailsQuery } from "@/graphql/PokemonDetailsQuery";

type PokemonDetailsContentProps = {
  selectedPokemonId: string;
};

type PokemonSprites = {
  front_default?: string;
  back_default?: string;
  front_shiny?: string;
  back_shiny?: string;
};

export default function PokemonDetailsContent({
  selectedPokemonId,
}: PokemonDetailsContentProps) {
  const data = useLazyLoadQuery<PokemonDetailsQueryType>(
    PokemonDetailsQuery,
    {
      id: selectedPokemonId,
    },
    {
      fetchPolicy: "store-or-network",
    },
  );
  console.log(data);

  const pokemon = data?.pokemon[0];

  if (!pokemon) {
    return (
      <section className="flex h-full items-center justify-center">
        <p className="text-slate-500">Pokémon not found.</p>
      </section>
    );
  }

  const sprites =
    (pokemon.sprites[0]?.sprites as PokemonSprites | undefined) ?? {};

  const spriteImages = [
    {
      label: "Front",
      src: sprites.front_default,
    },
    {
      label: "Back",
      src: sprites.back_default,
    },
    {
      label: "Front Shiny",
      src: sprites.front_shiny,
    },
    {
      label: "Back Shiny",
      src: sprites.back_shiny,
    },
  ];

  return (
    <section className="h-full overflow-y-auto bg-slate-50 p-8">
      <div className="mx-auto w-full max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col items-center">
          {sprites.front_default ? (
            <Image
              src={sprites.front_default}
              alt={pokemon.name}
              className="h-40 w-40 object-contain"
              width={160}
              height={160}
            />
          ) : (
            <div className="flex h-40 w-40 items-center justify-center rounded-full bg-slate-100">
              <span className="text-slate-400">No image</span>
            </div>
          )}

          <h1 className="mt-4 text-3xl font-bold capitalize">{pokemon.name}</h1>
        </div>

        <div className="mt-10 space-y-8">
          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Types
            </h2>

            <div className="flex flex-wrap gap-2">
              {pokemon.types.map(({ type }) => (
                <span
                  key={type.name}
                  className="rounded-full bg-sky-100 px-3 py-1 text-sm font-medium capitalize text-sky-700"
                >
                  {type.name}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Sprites
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {spriteImages.map((sprite) => (
                <div
                  key={sprite.label}
                  className="rounded-xl border border-slate-200 p-3"
                >
                  <p className="mb-2 text-center text-xs font-medium text-slate-500">
                    {sprite.label}
                  </p>

                  <div className="flex h-24 items-center justify-center">
                    {sprite.src ? (
                      <Image
                        src={sprite.src}
                        alt={sprite.label}
                        className="h-20 w-20 object-contain"
                        width={80}
                        height={80}
                      />
                    ) : (
                      <span className="text-xs text-slate-400">
                        Unavailable
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Moves
            </h2>

            <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4">
              {pokemon.moves.nodes.map(({ move }) => (
                <div
                  key={move.name}
                  className="rounded-md bg-slate-100 px-3 py-2 text-sm capitalize text-slate-700"
                >
                  {move.name.replace(/-/g, " ")}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
