/**
 * Safe local storage utility wrapper.
 * Handles server-side rendering (SSR) environments gracefully by checking if `window` is defined,
 * and wraps all operations in try-catch blocks to prevent hydration mismatches or browser credential crashes.
 */
export const safeLocalStorage = {
  /**
   * Retrieves an item from local storage.
   * Returns null if running in SSR or if retrieval fails.
   */
  getItem(key: string): string | null {
    if (typeof window === "undefined") {
      return null;
    }
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      console.warn(`[localStorage] Error reading key "${key}":`, error);
      return null;
    }
  },

  /**
   * Saves an item to local storage.
   * Silently fails/logs if running in SSR or if writing fails (e.g. QuotaExceededError).
   */
  setItem(key: string, value: string): void {
    if (typeof window === "undefined") {
      return;
    }
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      console.error(`[localStorage] Error writing key "${key}":`, error);
    }
  },

  /**
   * Removes an item from local storage.
   */
  removeItem(key: string): void {
    if (typeof window === "undefined") {
      return;
    }
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error(`[localStorage] Error removing key "${key}":`, error);
    }
  },

  /**
   * Safe JSON parsing helper to prevent syntax crashes from corrupted values.
   */
  getParsedItem<T>(key: string, fallback: T): T {
    const value = this.getItem(key);
    if (!value) {
      return fallback;
    }
    try {
      return JSON.parse(value) as T;
    } catch (error) {
      console.warn(`[localStorage] Error parsing JSON for key "${key}", using fallback.`, error);
      return fallback;
    }
  }
};
