import { graphql } from "react-relay";

export const PokemonListQuery = graphql`
  query PokemonListQuery($limit: Int!, $offset: Int!) {
    pokemon(limit: $limit, offset: $offset, order_by: { name: asc }) {
      id
      name
    }
  }
`;
