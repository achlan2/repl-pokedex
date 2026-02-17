import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline";
import { getCommands } from "./commands";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export function startRepl() {
  const rl = createInterface({
    input: stdin,
    output: stdout,
    prompt: "Pokedex > ",
  });

  rl.prompt();

  rl.on("line", (line) => {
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
      cmd.callback(commands);
    } catch (error) {
      console.error(error);
    }
    rl.prompt();
  });
}
