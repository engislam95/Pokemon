import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { PokemonDetailResponse, PokemonListResponse } from "./types";

const BASE_URL = import.meta.env.VITE_BASE_API as string;

export const pokemonApi = createApi({
  reducerPath: "pokemonApi",
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  endpoints: (build) => ({
    getAllPokemon: build.query<
      PokemonListResponse,
      { offset?: number; limit?: number }
    >({
      query: ({ offset = 0, limit = 20 }) =>
        `pokemon?offset=${offset}&limit=${limit}`,
    }),

    getPokemonByName: build.query<PokemonDetailResponse, string>({
      query: (name) => `pokemon/${name}`,
    }),
  }),
});

export const { useGetAllPokemonQuery, useGetPokemonByNameQuery } = pokemonApi;
