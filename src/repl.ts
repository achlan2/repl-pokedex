import { getCommands } from "./commands.js";
import { initState, State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export function startRepl(state: State) {
  const rl = state.readline;
  rl.prompt();

  rl.on("line", async (line) => {
    if (!line) {
      rl.prompt();
      return;
    }

    const input = cleanInput(line);
    const commandName = input[0];
    const commands = getCommands();
    const cmd = commands[commandName];
    if (!cmd) {
      console.log(
        `Unknown command: "${commandName}". Type "help" for a list of commands.`,
      );
      rl.prompt();
      return;
    }
    try {
      await cmd.callback(state);
    } catch (e) {
      console.log((e as Error).message);
    }
    rl.prompt();
  });
}
