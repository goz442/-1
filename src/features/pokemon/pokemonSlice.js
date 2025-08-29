import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getPokemonData } from "./pokemonAPI";

export const fetchPokemons = createAsyncThunk(
  "pokemon/fetchPokemons",
  async () => {
    const ids = Array.from({ length: 151 }, (_, i) => i + 1);
    const responses = await Promise.all(ids.map(id => getPokemonData(id)));
    return responses;
  }
);

const pokemonSlice = createSlice({
  name: "pokemon",
  initialState: { list: [], status: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemons.pending, (state) => { state.status = "loading"; })
      .addCase(fetchPokemons.fulfilled, (state, action) => {
        state.list = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchPokemons.rejected, (state) => { state.status = "failed"; });
  }
});

export default pokemonSlice.reducer;
