import { graphql } from "react-relay";

export const PokemonDetailsQuery = graphql`
  query PokemonDetailsQuery($id: Int!) {
    pokemon(where: { id: { _eq: $id } }, limit: 1) {
      id
      name

      types: pokemontypes(order_by: { slot: asc }) {
        slot
        type {
          name
        }
      }

      moves: pokemonmoves_aggregate(
        limit: 10
        distinct_on: move_id
        where: { movelearnmethod: { name: { _eq: "level-up" } } }
      ) {
        nodes {
          move {
            name
          }
        }
      }

      sprites: pokemonsprites(limit: 1) {
        sprites
      }
    }
  }
`;
