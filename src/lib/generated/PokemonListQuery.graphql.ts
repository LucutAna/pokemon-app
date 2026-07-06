/**
 * @generated SignedSource<<974b7d7f270565355f5120c56fb79ac5>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type PokemonListQuery$variables = {
  limit: number;
  offset: number;
};
export type PokemonListQuery$data = {
  readonly pokemon: ReadonlyArray<{
    readonly id: number;
    readonly name: string;
  }>;
};
export type PokemonListQuery = {
  response: PokemonListQuery$data;
  variables: PokemonListQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "limit"
  },
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "offset"
  }
],
v1 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "limit",
        "variableName": "limit"
      },
      {
        "kind": "Variable",
        "name": "offset",
        "variableName": "offset"
      },
      {
        "kind": "Literal",
        "name": "order_by",
        "value": {
          "name": "asc"
        }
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
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "name",
        "storageKey": null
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
    "name": "PokemonListQuery",
    "selections": (v1/*: any*/),
    "type": "query_root",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "PokemonListQuery",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "7f2b9284e9b44ec18b4b85246ca56d4f",
    "id": null,
    "metadata": {},
    "name": "PokemonListQuery",
    "operationKind": "query",
    "text": "query PokemonListQuery(\n  $limit: Int!\n  $offset: Int!\n) {\n  pokemon(limit: $limit, offset: $offset, order_by: {name: asc}) {\n    id\n    name\n  }\n}\n"
  }
};
})();

(node as any).hash = "92a6d8900b132464351abc70feacef92";

export default node;
