export const storage = {
  get(key) {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(key);
  },

  set(key, value) {
    localStorage.setItem(key, value);
  },

  remove(key) {
    localStorage.removeItem(key);
  },
};
