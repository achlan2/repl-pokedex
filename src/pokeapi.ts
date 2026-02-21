import { Cache } from "./pokecache.js";
import type { ShallowLocations, Location, Pokemon } from "./types.js";

export class PokeApi {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  cache: Cache;

  constructor() {
    this.cache = new Cache(10000);
  }

  async fetchLocations(pageUrl?: string): Promise<ShallowLocations> {
    try {
      const url = pageUrl || PokeApi.baseURL + "/location-area";
      const cacheData = this.cache.get<ShallowLocations>(url);
      if (cacheData) {
        return cacheData;
      }
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`${res.status} ${res.statusText}`);
      }
      const data: ShallowLocations = await res.json();
      this.cache.add<ShallowLocations>(url, data);
      return data;
    } catch (e) {
      throw new Error(`Error fetching locations: ${(e as Error).message}`);
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    try {
      const url = `${PokeApi.baseURL}/location-area/${locationName}`;
      const cacheData = this.cache.get<Location>(url);
      if (cacheData) {
        return cacheData;
      }
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`${res.status} ${res.statusText}`);
      }
      const data: Location = await res.json();
      this.cache.add<Location>(url, data);
      return data;
    } catch (e) {
      throw new Error(
        `Error fetching locations '${locationName}': ${(e as Error).message}`,
      );
    }
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    try {
      const url = `${PokeApi.baseURL}/pokemon/${pokemonName}`;
      const cacheData = this.cache.get<Pokemon>(url);
      if (cacheData) {
        return cacheData;
      }
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`${res.status} ${res.statusText}`);
      }
      const data: Pokemon = await res.json();
      this.cache.add<Pokemon>(url, data);
      return data;
    } catch (e) {
      throw new Error(
        `Error fetching pokemon '${pokemonName}': ${(e as Error).message}`,
      );
    }
  }
}
