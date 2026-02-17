import type { CLICommand } from "./state.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapB } from "./command_mapb.js";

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
  };
}
