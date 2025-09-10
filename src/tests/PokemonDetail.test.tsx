import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import PokemonDetail from "../pages/PokemonDetail";

const mockUseGetPokemonByNameQuery = vi.fn();

vi.mock("../state/features/pokemon/slice", () => ({
  useGetPokemonByNameQuery: (name: string) =>
    mockUseGetPokemonByNameQuery(name),
}));

describe("PokemonDetail", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders Pokemon details when data is available", () => {
    mockUseGetPokemonByNameQuery.mockReturnValue({
      data: {
        id: 1,
        name: "bulbasaur",
        height: 7,
        weight: 69,
        types: [{ type: { name: "grass" } }, { type: { name: "poison" } }],
        sprites: { front_default: "bulbasaur.png" },
      },
      isLoading: false,
      error: null,
    });

    render(
      <MemoryRouter initialEntries={["/pokemon/bulbasaur"]}>
        <Routes>
          <Route path="/pokemon/:name" element={<PokemonDetail />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/bulbasaur/i)).toBeInTheDocument();
    expect(screen.getByText(/Height/)).toBeInTheDocument();
    expect(screen.getByText(/Weight/)).toBeInTheDocument();
    expect(screen.getByAltText(/bulbasaur/i)).toHaveAttribute(
      "src",
      "bulbasaur.png"
    );
  });

  it("shows loading state", () => {
    mockUseGetPokemonByNameQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    });

    render(
      <MemoryRouter initialEntries={["/pokemon/bulbasaur"]}>
        <Routes>
          <Route path="/pokemon/:name" element={<PokemonDetail />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });

  it("shows error state", () => {
    mockUseGetPokemonByNameQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: true,
    });

    render(
      <MemoryRouter initialEntries={["/pokemon/bulbasaur"]}>
        <Routes>
          <Route path="/pokemon/:name" element={<PokemonDetail />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/Error loading details/i)).toBeInTheDocument();
  });
});
