import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Detail() {
  const { id } = useParams();
  const pokemon = useSelector(state => state.pokemon.list.find(p => p.id === Number(id)));

  if (!pokemon) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="flex flex-col items-center p-8 bg-white shadow-2xl rounded-3xl max-w-xl mx-auto mt-10">
      <img src={pokemon.front} alt={pokemon.name} className="w-32 h-32 mb-4" />
      <h1 className="capitalize text-3xl font-extrabold mb-4 text-center">{pokemon.name}</h1>
      <p className="text-gray-700 mb-4 text-center">{pokemon.description}</p>
      <div className="flex gap-4 mt-4 text-gray-600">
        <p>ID: {pokemon.id}</p>
        <p>Height: {pokemon.height}</p>
        <p>Weight: {pokemon.weight}</p>
      </div>
    </div>
  );
}
