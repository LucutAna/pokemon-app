type Props = {
  pokemon: {
    id: string;
    name: string;
  };
  isActive: boolean;
  onSelectPokemon: (id: string) => void;
};

export default function PokemonListItem({
  pokemon,
  isActive,
  onSelectPokemon,
}: Props) {
  return (
    <button
      onClick={() => onSelectPokemon(pokemon.id)}
      className="
        w-full
        border-b border-slate-200
        p-4
        text-left
        transition
        hover:bg-slate-100
        cursor-pointer
      "
    >
      <span
        className={`capitalize ${isActive ? "font-semibold text-sky-700" : "text-slate-800"}`}
      >
        {pokemon.name}
      </span>
    </button>
  );
}
