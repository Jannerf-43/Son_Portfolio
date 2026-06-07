// bookmarks.js — saved-post store backed by localStorage.
// Demonstrates client-side persistence: bookmark a post on the blog and the
// state survives navigation and reloads. Works on a real server / Vercel
// (localStorage is unavailable in some sandboxed previews, so reads/writes
// are wrapped in try/catch and degrade gracefully).

const KEY = "jannerf:bookmarks";

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    return new Set(Array.isArray(raw) ? raw : []);
  } catch {
    return new Set();
  }
}

const ids = load();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify([...ids]));
  } catch {
    /* storage blocked — keep in-memory only */
  }
}

export const bookmarks = {
  has: (id) => ids.has(id),
  toggle(id) {
    if (ids.has(id)) ids.delete(id);
    else ids.add(id);
    persist();
    return ids.has(id);
  },
  get size() {
    return ids.size;
  },
  list() {
    return [...ids];
  },
};
