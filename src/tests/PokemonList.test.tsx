import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import PokemonList from "../pages/PokemonList";

const mockUseGetAllPokemonQuery = vi.fn();

vi.mock("../state/features/pokemon/slice", () => ({
  useGetAllPokemonQuery: (args: { offset: number; limit: number }) =>
    mockUseGetAllPokemonQuery(args),
}));

describe("PokemonList", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders a list of Pokemon from API", () => {
    mockUseGetAllPokemonQuery.mockReturnValue({
      data: {
        count: 1302,
        results: [
          { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
          { name: "charmander", url: "https://pokeapi.co/api/v2/pokemon/4/" },
        ],
      },
      isLoading: false,
      error: null,
    });

    render(
      <MemoryRouter>
        <PokemonList />
      </MemoryRouter>
    );

    expect(screen.getByText("bulbasaur")).toBeInTheDocument();
    expect(screen.getByText("charmander")).toBeInTheDocument();
  });

  it("shows loading state", () => {
    mockUseGetAllPokemonQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    });

    render(
      <MemoryRouter>
        <PokemonList />
      </MemoryRouter>
    );

    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });

  it("shows error state", () => {
    mockUseGetAllPokemonQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: true,
    });

    render(
      <MemoryRouter>
        <PokemonList />
      </MemoryRouter>
    );

    expect(screen.getByText(/Error loading Pokemon/i)).toBeInTheDocument();
  });
});
