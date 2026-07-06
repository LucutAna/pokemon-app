import {
  Environment,
  Network,
  RecordSource,
  Store,
  type Variables,
} from "relay-runtime";

//needed this because relay-runtime expects the id to be a string, but the API returns it as a number (converting numeric id fields to strings)
function normalizeRelayIds(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(normalizeRelayIds);
  }

  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    const result: Record<string, unknown> = {};

    for (const [key, val] of Object.entries(obj)) {
      if (key === "id" && typeof val === "number") {
        result[key] = String(val);
      } else {
        result[key] = normalizeRelayIds(val);
      }
    }

    return result;
  }

  return value;
}

const endpoint =
  process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ??
  "https://graphql.pokeapi.co/v1beta2";

async function fetchGraphQL(
  params: { text?: string | null },
  variables: Variables,
) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({
      query: params.text,
      variables,
    }),
  });

  if (!response.ok) {
    throw new Error(`GraphQL request failed: ${response.status}`);
  }
  const json = await response.json();

  return normalizeRelayIds(json) as Record<string, unknown>;
}

export function createRelayEnvironment() {
  return new Environment({
    network: Network.create(fetchGraphQL),
    store: new Store(new RecordSource()),
  });
}
