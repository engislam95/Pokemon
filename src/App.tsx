import { BrowserRouter, Routes, Route } from "react-router-dom";
import PokemonList from "./pages/PokemonList";
import PokemonDetail from "./pages/PokemonDetail";
import "./App.css";
import { Header } from "./component/Header";

export const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <div className="min-h-screen bg-gray-50 p-6 mx-5">
        <main>
          <Routes>
            <Route path="/" element={<PokemonList />} />
            <Route path="/pokemon/:name" element={<PokemonDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};
