import type { State } from "./state";

export async function commandPokedex(state: State, ...args: string[]) {
  const pokemonList = Object.keys(state.pokedex);
  if (pokemonList.length == 0) {
    console.log(`You don't have a pokemon`);
    return;
  }
  console.log(`Your Pokedex:`);
  pokemonList.forEach((pokemon) => {
    console.log(` - ${pokemon}`);
  });
}
