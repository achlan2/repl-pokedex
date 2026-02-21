import type { State } from "./state";

export async function commandCatch(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("you must provide a pokemon name");
  }
  const name = args[0];
  const data = await state.pokeAPI.fetchPokemon(name);
  if (!data) {
    console.log("There is No Pokemon Founded!");
    return;
  }
  console.log(`Throwing a Pokeball at ${data.name}...`);
  const probability = Math.max(0.05, 1 - data.base_experience / 500);
  const roll = Math.random();

  if (roll < probability) {
    console.log(`${data.name} was caught!`);
    state.pokedex[data.name] = data;
  } else {
    console.log(`${data.name} escaped!`);
  }
}
