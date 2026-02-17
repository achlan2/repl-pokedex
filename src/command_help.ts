import type { CLICommand } from "./command";

export function commandHelp(commands: Record<string, CLICommand>) {
  console.log("\nWelcome to the Pokedex!");
  console.log("Usage:\n");
  Object.keys(commands).forEach((key) => {
    console.log(`${commands[key].name}: ${commands[key].description}`);
  });
}
