/**
 * @generated SignedSource<<4e69f43e7762880586bf07fafbefc9b0>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type PokemonDetailsQuery$variables = {
  id: number;
};
export type PokemonDetailsQuery$data = {
  readonly pokemon: ReadonlyArray<{
    readonly id: number;
    readonly moves: {
      readonly nodes: ReadonlyArray<{
        readonly move: {
          readonly name: string;
        } | null | undefined;
      }>;
    };
    readonly name: string;
    readonly sprites: ReadonlyArray<{
      readonly sprites: any;
    }>;
    readonly types: ReadonlyArray<{
      readonly slot: number;
      readonly type: {
        readonly name: string;
      } | null | undefined;
    }>;
  }>;
};
export type PokemonDetailsQuery = {
  response: PokemonDetailsQuery$data;
  variables: PokemonDetailsQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "id"
  }
],
v1 = {
  "kind": "Literal",
  "name": "limit",
  "value": 1
},
v2 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "name",
  "storageKey": null
},
v3 = [
  (v2/*: any*/)
],
v4 = [
  {
    "alias": null,
    "args": [
      (v1/*: any*/),
      {
        "fields": [
          {
            "fields": [
              {
                "kind": "Variable",
                "name": "_eq",
                "variableName": "id"
              }
            ],
            "kind": "ObjectValue",
            "name": "id"
          }
        ],
        "kind": "ObjectValue",
        "name": "where"
      }
    ],
    "concreteType": "pokemon",
    "kind": "LinkedField",
    "name": "pokemon",
    "plural": true,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "id",
        "storageKey": null
      },
      (v2/*: any*/),
      {
        "alias": "types",
        "args": [
          {
            "kind": "Literal",
            "name": "order_by",
            "value": {
              "slot": "asc"
            }
          }
        ],
        "concreteType": "pokemontype",
        "kind": "LinkedField",
        "name": "pokemontypes",
        "plural": true,
        "selections": [
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "slot",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "concreteType": "type",
            "kind": "LinkedField",
            "name": "type",
            "plural": false,
            "selections": (v3/*: any*/),
            "storageKey": null
          }
        ],
        "storageKey": "pokemontypes(order_by:{\"slot\":\"asc\"})"
      },
      {
        "alias": "moves",
        "args": [
          {
            "kind": "Literal",
            "name": "distinct_on",
            "value": "move_id"
          },
          {
            "kind": "Literal",
            "name": "limit",
            "value": 10
          },
          {
            "kind": "Literal",
            "name": "where",
            "value": {
              "movelearnmethod": {
                "name": {
                  "_eq": "level-up"
                }
              }
            }
          }
        ],
        "concreteType": "pokemonmove_aggregate",
        "kind": "LinkedField",
        "name": "pokemonmoves_aggregate",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "pokemonmove",
            "kind": "LinkedField",
            "name": "nodes",
            "plural": true,
            "selections": [
              {
                "alias": null,
                "args": null,
                "concreteType": "move",
                "kind": "LinkedField",
                "name": "move",
                "plural": false,
                "selections": (v3/*: any*/),
                "storageKey": null
              }
            ],
            "storageKey": null
          }
        ],
        "storageKey": "pokemonmoves_aggregate(distinct_on:\"move_id\",limit:10,where:{\"movelearnmethod\":{\"name\":{\"_eq\":\"level-up\"}}})"
      },
      {
        "alias": "sprites",
        "args": [
          (v1/*: any*/)
        ],
        "concreteType": "pokemonsprites",
        "kind": "LinkedField",
        "name": "pokemonsprites",
        "plural": true,
        "selections": [
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "sprites",
            "storageKey": null
          }
        ],
        "storageKey": "pokemonsprites(limit:1)"
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "PokemonDetailsQuery",
    "selections": (v4/*: any*/),
    "type": "query_root",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "PokemonDetailsQuery",
    "selections": (v4/*: any*/)
  },
  "params": {
    "cacheID": "37a6c692335034afd461198ee280883e",
    "id": null,
    "metadata": {},
    "name": "PokemonDetailsQuery",
    "operationKind": "query",
    "text": "query PokemonDetailsQuery(\n  $id: Int!\n) {\n  pokemon(where: {id: {_eq: $id}}, limit: 1) {\n    id\n    name\n    types: pokemontypes(order_by: {slot: asc}) {\n      slot\n      type {\n        name\n      }\n    }\n    moves: pokemonmoves_aggregate(limit: 10, distinct_on: move_id, where: {movelearnmethod: {name: {_eq: \"level-up\"}}}) {\n      nodes {\n        move {\n          name\n        }\n      }\n    }\n    sprites: pokemonsprites(limit: 1) {\n      sprites\n    }\n  }\n}\n"
  }
};
})();

(node as any).hash = "136eb1ef790d963fac66dac374d31e64";

export default node;
