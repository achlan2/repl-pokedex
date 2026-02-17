import type { State } from "./state.js";

export async function commandHelp({ commands }: State) {
  console.log("\nWelcome to the Pokedex!");
  console.log("Usage:\n");

  Object.keys(commands).forEach((key) => {
    console.log(`${commands[key].name}: ${commands[key].description}`);
  });
}
