import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline";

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
    console.log(`Your command was: ${input[0]}`);
    rl.prompt();
  });
}
