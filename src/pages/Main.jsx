import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPokemons } from "../features/pokemon/pokemonSlice";
import { Link } from "react-router-dom";

export default function Main() {
  const dispatch = useDispatch();
  const { list, status } = useSelector((state) => state.pokemon);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (status === "idle") dispatch(fetchPokemons());
  }, [status, dispatch]);

  if (status === "loading")
    return <p className="text-center mt-10">Loading...</p>;

  // 검색 필터 적용
  const filteredList = list.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* 검색창 */}
      <input
        type="text"
        placeholder="포켓몬 이름 검색"
        className="w-full p-2 mb-6 rounded-lg border border-gray-300"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 카드 섹션 */}
      <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {filteredList.map((p) => (
          <Link
            to={`/detail/${p.id}`}
            key={p.id}
            className="bg-white shadow-xl rounded-2xl p-4 flex flex-col items-center hover:scale-105 transition transform duration-200 relative group"
          >
            {/* 이미지 */}
            <img src={p.front} alt={p.name} className="w-24 h-24 mb-2" />

            {/* 이름 */}
            <h2 className="capitalize font-extrabold text-lg text-gray-800">
              {p.name}
            </h2>

            {/* 마우스오버 설명 */}
            <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center text-sm text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity bg-white p-2 rounded-lg shadow-lg">
              {p.description.slice(0, 60)}...
            </p>
          </Link>
        ))}
      </section>
    </div>
  );
}
