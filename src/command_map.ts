import type { State } from "./state";

export async function commandMap(state: State) {
  console.log();
  const data = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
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
