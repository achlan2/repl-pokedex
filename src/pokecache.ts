export class Cache {
  #cache = new Map<string, CacheEntry<any>>();

  #reapIntervalId: NodeJS.Timeout | undefined = undefined;

  #interval: number;

  constructor(interval: number) {
    this.#interval = interval;
    this.#startReapLoop();
  }

  #reap() {
    const now = Date.now();
    for (const [key, entry] of this.#cache) {
      if (now - entry.createdAt > this.#interval) {
        this.#cache.delete(key);
      }
    }
  }

  #startReapLoop() {
    this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
  }

  stopReapLoop() {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }

  add<T>(key: string, value: T) {
    this.#cache.set(key, { createdAt: Date.now(), val: value });
  }

  get<T>(key: string): T | undefined {
    const res = this.#cache.get(key);

    return res?.val;
  }
}

type CacheEntry<T> = {
  createdAt: number;
  val: T;
};
