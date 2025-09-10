import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetAllPokemonQuery } from "../state/features/pokemon/slice";
import type { PokemonSummary } from "../state/features/pokemon/types";
import Pagination from "../component/Pagination";

export default function PokemonList() {
  const [page, setPage] = useState(0);
  const limit = 6;
  const offset = page * limit;

  const { data, error, isLoading } = useGetAllPokemonQuery({
    offset,
    limit,
  });

  const getPokemonId = (url: string) => {
    const parts = url.split("/").filter(Boolean);
    return parts[parts.length - 1];
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading Pokemon.</div>;

  if (!data) {
    return <></>;
  }
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-20">
        {data?.results.map((p: PokemonSummary) => {
          const id = getPokemonId(p.url);
          const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

          return (
            <Link
              key={p.name}
              to={`/pokemon/${p.name}`}
              className="pokemon-card bg-white shadow hover:shadow-md transition rounded-lg p-4 flex flex-col items-center"
            >
              <img
                src={imageUrl}
                alt={p.name}
                className="w-24 h-24 object-contain mb-2"
              />
              <div className="font-semibold capitalize">{p.name}</div>
            </Link>
          );
        })}
      </div>

      {/* Pagination controls */}
      <Pagination
        page={page}
        setPage={setPage}
        count={data.count}
        limit={limit}
      />
    </div>
  );
}
