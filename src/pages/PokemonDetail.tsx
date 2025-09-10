import { useParams, Link } from "react-router-dom";
import { useGetPokemonByNameQuery } from "../state/features/pokemon/slice";

export default function PokemonDetail() {
  const { name } = useParams<{ name: string }>();
  const { data, isLoading, error } = useGetPokemonByNameQuery(name || "");

  if (isLoading) return <div className="text-center py-10">Loading...</div>;
  if (error)
    return (
      <div className="text-center text-red-500 py-10">
        Error loading details.
      </div>
    );

  if (!data) {
    return <></>;
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <Link
        to="/"
        className="inline-block mb-4 text-pink-500 hover:text-pink-600 font-semibold"
      >
        ← Back
      </Link>

      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="bg-pink-100 flex justify-center items-center p-6">
          <img
            src={
              data?.sprites?.other?.["official-artwork"]?.front_default ||
              data?.sprites?.front_default
            }
            alt={data?.name}
            className="w-40 h-40 object-contain"
          />
        </div>

        <div className="p-6 text-center">
          <h2 className="text-3xl font-bold capitalize text-gray-800 mb-3">
            {data?.name}
          </h2>

          <div className="flex justify-center gap-2 mb-4">
            {data?.types.map((t: any) => (
              <span
                key={t.type.name}
                className="px-3 py-1 rounded-full text-sm font-medium bg-pink-200 text-pink-700"
              >
                {t.type.name}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 text-gray-700">
            <div className="bg-pink-50 rounded-lg p-3">
              <p className="text-sm text-gray-500">Height</p>
              <p className="font-semibold">{data?.height * 10} CM</p>
            </div>
            <div className="bg-pink-50 rounded-lg p-3">
              <p className="text-sm text-gray-500">Weight</p>
              <p className="font-semibold">{data?.weight / 10} KG</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
