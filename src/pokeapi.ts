import { Cache } from "./pokecache.js";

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
}

type Common = {
  name: string;
  url: string;
};

export type ShallowLocations = {
  results: Array<Common>;
  count: number;
  next?: string;
  previous?: string;
};

export type Location = {
  encounter_method_rates: {
    encounter_method: Common;
    version_details: {
      rate: number;
      version: Common;
    }[];
  }[];
  game_index: number;
  id: number;
  location: Common;
  name: string;
  names: {
    language: Common;
    name: string;
  }[];
  pokemon_encounters: {
    pokemon: Common;
    version_details: {
      encounter_details: {
        chance: number;
        condition_values: any[];
        max_level: number;
        method: Common;
        min_level: number;
      }[];
      max_chance: number;
      version: Common;
    }[];
  }[];
};
