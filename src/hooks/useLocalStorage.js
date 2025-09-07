// @ts-check
import { useEffect, useState } from "react";

/**
 * Persist a state value in localStorage.
 * @template T
 * @param {string} key
 * @param {T} initial
 * @returns {[T, import("react").Dispatch<import("react").SetStateAction<T>>]}
 */
export function useLocalStorage(key, initial) {
  // Cast import.meta to any to avoid TS complaints in JS files
  const meta = (typeof import.meta !== "undefined" ? /** @type {any} */ (import.meta) : {});
  const mode = meta?.env?.MODE || "development";
  const isProd = mode === "production";

  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw != null ? JSON.parse(raw) : initial;
    } catch (err) {
      if (!isProd) console.warn("useLocalStorage: read failed for key:", key, err);
      return initial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      if (!isProd) console.warn("useLocalStorage: write failed for key:", key, err);
    }
  }, [key, value, isProd]);

  return [value, setValue];
}
