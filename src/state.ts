import { stdin, stdout } from "process";
import { createInterface, Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeApi } from "./pokeapi.js";
import type { Pokemon } from "./types.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  readline: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeApi;
  nextLocationsURL?: string;
  prevLocationsURL?: string;
  pokedex: Record<string, Pokemon>;
};

export function initState(): State {
  const rl = createInterface({
    input: stdin,
    output: stdout,
    prompt: "Pokedex > ",
  });

  return {
    readline: rl,
    commands: getCommands(),
    pokeAPI: new PokeApi(),
    prevLocationsURL: "",
    nextLocationsURL: "",
    pokedex: {},
  };
}
