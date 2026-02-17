import type { State } from "./state";

export async function commandMapB(state: State) {
  if (!state.prevLocationsURL) {
    throw new Error("you're on the first page");
  }
  console.log();
  const data = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
  data.results.forEach((dt) => {
    console.log(`${dt.name}`);
  });
  if (data.next) {
    state.nextLocationsURL = data.next;
  }
  if (data.previous) {
    state.prevLocationsURL = data.previous;
  }
}
