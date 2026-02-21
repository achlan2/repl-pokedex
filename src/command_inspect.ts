import type { State } from "./state";

export async function commandInspect(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("you must provide a pokemon name");
  }
  const name = args[0];
  const data = state.pokedex[name];
  if (!data) {
    console.log("you have not caught that pokemon");
    return;
  }
  console.log(`Name: ${data.name}`);
  console.log(`Height: ${data.height}`);
  console.log(`Stats:`);
  data.stats.forEach((stat) => {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  });

  console.log(`Types:`);
  data.types.forEach((type) => {
    console.log(`  -${type.type.name}`);
  });
}
