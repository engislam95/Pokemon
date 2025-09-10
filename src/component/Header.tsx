import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <header className="flex items-center justify-between bg-pink-100 shadow-md px-6 py-4 rounded-b-xl mb-5">
      <div className="flex items-center gap-4 select-none">
        <h1 className="text-2xl font-bold tracking-wide text-gray-700">
          <Link to="/" className="text-2xl font-bold">
            POKEMON
          </Link>
        </h1>
      </div>
    </header>
  );
};
