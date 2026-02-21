import type { CLICommand } from "./state.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapB } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the pokedex",
      callback: commandExit,
    },
    map: {
      name: "map",
      description: "Get list pokemon map locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Get the previous list pokemon map locations",
      callback: commandMapB,
    },
    explore: {
      name: "explore <location_name>",
      description: "Get the previous list pokemon map locations",
      callback: commandExplore,
    },
    catch: {
      name: "catch <pokemon_name>",
      description: "Attempt of catching a pokemon",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect <pokemon_name>",
      description: "Inspect a pokemon that already caught",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "show already catched pokemons",
      callback: commandPokedex,
    },
  };
}
