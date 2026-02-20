import type { State } from "./state";

export async function commandExplore(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("you must provide a location name");
  }
  const name = args[0];
  console.log(`Exploring ${name}...`);
  const data = await state.pokeAPI.fetchLocation(name);
  if (!data || data.pokemon_encounters.length < 1) {
    console.log("There is No Pokemon Founded!");
    return;
  }
  console.log("Found Pokemon:");
  data.pokemon_encounters.forEach((pokemon) => {
    console.log(`- ${pokemon.pokemon.name}`);
  });
}
