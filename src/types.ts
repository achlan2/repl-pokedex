type NamedAPIResource = {
  name: string;
  url: string;
};

type NullableString = string | null;

type BasicSprites = {
  front_default?: NullableString;
  front_female?: NullableString;
  front_shiny?: NullableString;
  front_shiny_female?: NullableString;
  back_default?: NullableString;
  back_female?: NullableString;
  back_shiny?: NullableString;
  back_shiny_female?: NullableString;
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;

  abilities: {
    is_hidden: boolean;
    slot: number;
    ability: NamedAPIResource;
  }[];

  forms: NamedAPIResource[];

  game_indices: {
    game_index: number;
    version: NamedAPIResource;
  }[];

  held_items: {
    item: NamedAPIResource;
    version_details: {
      rarity: number;
      version: NamedAPIResource;
    }[];
  }[];

  location_area_encounters: string;

  moves: {
    move: NamedAPIResource;
    version_group_details: {
      level_learned_at: number;
      version_group: NamedAPIResource;
      move_learn_method: NamedAPIResource;
      order: number;
    }[];
  }[];

  species: NamedAPIResource;

  sprites: BasicSprites & {
    other?: Record<string, BasicSprites>;
    versions?: Record<string, Record<string, BasicSprites>>;
  };

  cries: {
    latest: string;
    legacy: string;
  };

  stats: {
    base_stat: number;
    effort: number;
    stat: NamedAPIResource;
  }[];

  types: {
    slot: number;
    type: NamedAPIResource;
  }[];

  past_types: {
    generation: NamedAPIResource;
    types: {
      slot: number;
      type: NamedAPIResource;
    }[];
  }[];

  past_abilities: {
    generation: NamedAPIResource;
    abilities: {
      ability: NamedAPIResource;
      is_hidden: boolean;
      slot: number;
    }[];
  }[];
};
// END Of Pokemon Types
//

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
