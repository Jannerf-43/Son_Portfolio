// BlogStore.js — holds the blog's state (active filter + search query) and
// derives the visible post list from it. This is the data-processing core.
//
// Demonstrates:
//   • ES class with private-ish state and a simple observer (subscribe/emit)
//   • Array methods: map, filter, sort, slice, flatMap, reduce
//   • Map / Set for counts and the tag cloud

import { Post } from "./Post.js";
import { bookmarks } from "../lib/bookmarks.js";

export class BlogStore {
  constructor(rawPosts) {
    // turn plain data into rich Post instances
    this.posts = rawPosts.map((data) => new Post(data));
    this.filter = { type: "latest", value: "" };
    this.query = "";
    this._listeners = new Set();
  }

  // --- observer pattern: views subscribe and re-render on change ---
  subscribe(listener) {
    this._listeners.add(listener);
    return () => this._listeners.delete(listener); // returns an unsubscribe fn
  }
  _emit() {
    this._listeners.forEach((fn) => fn(this));
  }

  // --- mutations ---
  setFilter(type, value = "") {
    this.filter = { type, value };
    this.query = "";
    this._emit();
  }
  setQuery(query) {
    this.query = query;
    this._emit();
  }

  get isSearching() {
    return this.query.trim().length > 0;
  }

  // counts per status & category, computed in one reduce pass
  get counts() {
    return this.posts.reduce(
      (acc, post) => {
        acc.all += 1;
        acc[post.status] = (acc[post.status] || 0) + 1;
        acc[post.cat] = (acc[post.cat] || 0) + 1;
        return acc;
      },
      { all: 0 }
    );
  }

  // unique tags with frequency, sorted by popularity: [["Python", 3], ...]
  get tagCloud() {
    const freq = this.posts
      .flatMap((post) => post.tags)
      .reduce((map, tag) => map.set(tag, (map.get(tag) || 0) + 1), new Map());
    return [...freq.entries()].sort((a, b) => b[1] - a[1]);
  }

  // the list to render, derived from query OR active filter
  get visiblePosts() {
    const sorted = [...this.posts].sort((a, b) => a.compareByDate(b));

    if (this.isSearching) {
      return sorted.filter((post) => post.matches(this.query));
    }

    const { type, value } = this.filter;
    switch (type) {
      case "latest":
        return sorted.slice(0, 5);
      case "status":
        return sorted.filter((post) => post.status === value);
      case "category":
        return sorted.filter((post) => post.cat === value);
      case "tag":
        return sorted.filter((post) => post.tags.includes(value));
      case "bookmarked":
        return sorted.filter((post) => bookmarks.has(post.id));
      case "all":
      default:
        return sorted;
    }
  }

  getById(id) {
    return this.posts.find((post) => post.id === id);
  }

  // newest-first list (used by the post page for prev/next)
  get ordered() {
    return [...this.posts].sort((a, b) => a.compareByDate(b));
  }
}
