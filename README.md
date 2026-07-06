## Pokémon App

A simple Pokémon app built with Next.js, Relay, GraphQL, Tailwind and TypeScript.

## Features

-Infinite scrolling Pokémon list using offset-based pagination (limit / offset)
-Pokémon details view
-Loading and error states
-Relay-powered GraphQL data fetching
-Responsive layout
-Optimized image loading with Next.js Image component

## Setup

1. Clone the repository
   git clone <repository-url>
   cd <repository-name>

2. Install dependencies
   `npm install`

3. Copy `.env` to `.env.local` and set your GraphQL endpoint:

   ```bash
   NEXT_PUBLIC_GRAPHQL_ENDPOINT=https://graphql.pokeapi.co/v1beta2
   ```

4. Generate Relay artifacts
   `npm run relay`

5. Start the development server
   `npm run dev`

The application will be available at:

`http://localhost:3000`

Relay artifacts are generated in `src/lib/generated`.

## Architecture

The application is split into two main areas:

1. Sidebar

- Infinite scrolling Pokémon list
- Offset-based pagination using limit and offset
- Loads additional Pokémon as the user scrolls

2. Details View

- Displays the selected Pokémon
- Shows:
  - Name
  - Types
  - Moves
  - Sprites

Relay is used as the GraphQL client. Separate queries are used for the Pokémon list and Pokémon details to avoid over-fetching.

## Performance Considerationss

Several optimizations were implemented:

- Offset-based pagination
- Infinite scrolling with IntersectionObserver
- Separate queries for list and details
- Relay cache (store-or-network)
- Next.js optimized Image
- Responsive layout
- Loading and error handling
- Avoiding unnecessary requests by fetching only the required fields for each view

## Assumptions

- The GraphQL API supports limit and offset pagination.
- Pokémon are uniquely identified by their id when loading details.
- Sprite URLs are provided by the GraphQL API.

## Trade-offs

- GraphQL fragments were not introduced because the details view is currently implemented as a single component. As the application grows and the details view is split into smaller components (e.g. Header, Types, Moves, Sprites), fragments would improve maintainability by allowing each component to define its own data dependencies.

- Pokémon details are fetched on demand rather than preloaded. This keeps the initial bundle and network usage smaller, at the cost of a request when selecting a Pokémon.

- The details query intentionally fetches only the fields required by the UI to minimize network payload and avoid over-fetching

## Future Improvements

- Introduce Relay fragments after splitting the details view into smaller components.
- Use `useQueryLoader` and `usePreloadedQuery` to preload Pokémon details.
- Add Pokémon search and filtering.
