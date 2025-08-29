export const getPokemonData = async (id) => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const data = await res.json();

  const krRes = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
  const krData = await krRes.json();

  const krName = krData.names.find(n => n.language.name === "ko")?.name || data.name;

  const krDescriptions = krData.flavor_text_entries
    .filter(entry => entry.language.name === "ko")
    .map(entry => entry.flavor_text.replace(/\n|\f/g, " "));
  const krDescription = [...new Set(krDescriptions)].join(" ");

  return {
    id: data.id,
    name: krName,
    front: data.sprites.front_default,
    back: data.sprites.back_default,
    description: krDescription,
    height: data.height,
    weight: data.weight
  };
};
