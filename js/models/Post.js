// Post.js — a class that wraps one raw post object and adds behaviour.
// Demonstrates: ES classes, getters, and instance methods over array data.

import { formatDate } from "../lib/util.js";

export class Post {
  constructor(data) {
    // copy the plain-data fields (id, title, cat, status, date, read, tags, ...)
    Object.assign(this, data);
  }

  get formattedDate() {
    return formatDate(this.date);
  }

  // maps the Korean status to a CSS class used by the badge
  get statusClass() {
    return this.status === "공부중" ? "studying" : "done";
  }

  get year() {
    return Number(this.date.slice(0, 4));
  }

  get readLabel() {
    return `약 ${this.read}분 분량`;
  }

  // full-text match across title / excerpt / category / status / tags
  matches(query) {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const haystack = [this.title, this.excerpt, this.cat, this.status, ...this.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  // comparator for sorting newest-first: posts.sort((a, b) => a.compareByDate(b))
  compareByDate(other) {
    return other.date.localeCompare(this.date);
  }
}
