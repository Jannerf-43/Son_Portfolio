// post.js — single-article page. The post id is taken from the URL HASH
// (post.html#p1). Using the hash (instead of ?id=) keeps routing working on
// every static host — including dev servers like `serve` that rewrite or
// redirect ".html" URLs and would otherwise drop the query string.
// Demonstrates: client-side routing, array find / indexing for prev-next,
// DOM building, event handling, and the shared bookmark store.

import { $, el, mount } from "../lib/dom.js";
import { mountTopbar } from "../components/topbar.js";
import { rawPosts } from "../data/posts.js";
import { BlogStore } from "../models/BlogStore.js";
import { bookmarks } from "../lib/bookmarks.js";

mountTopbar("blog");

const store = new BlogStore(rawPosts);
const root = $("#article");

// read the post id from the hash, e.g. "post.html#p1" → "p1"
function currentId() {
  return decodeURIComponent(window.location.hash.replace(/^#/, "")).trim();
}

// render the right view for the current hash
function route() {
  const id = currentId();
  const post = id ? store.getById(id) : null;
  if (!post) {
    renderNotFound(id);
  } else {
    document.title = `${post.title} — Jannerf.Blog`;
    renderArticle(post);
  }
  window.scrollTo(0, 0);
}

// prev / next links only change the hash, so re-render on hashchange
window.addEventListener("hashchange", route);
route();

function renderNotFound(requestedId) {
  // help the reader (and the author) understand WHY it failed
  const detail = requestedId
    ? `요청한 글 id "${requestedId}" 를 찾지 못했어요. js/data/posts.js 에 이 id가 있는지 확인하세요.`
    : "표시할 글이 지정되지 않았어요. 블로그 목록에서 글 카드를 클릭해 열어주세요. (post.html 을 직접 여는 페이지가 아닙니다)";
  mount(
    root,
    el("div", { class: "art-404" },
      el("div", { class: "big" }, "🛰️"),
      el("h1", {}, "글을 찾을 수 없어요"),
      el("p", {}, detail),
      el("a", { href: "blog.html" }, "← 블로그로 돌아가기")
    )
  );
}

function renderArticle(post) {
  // prev / next within the newest-first ordering
  const ordered = store.ordered;
  const index = ordered.findIndex((p) => p.id === post.id);
  const newer = ordered[index - 1] || null; // toward the top of the list
  const older = ordered[index + 1] || null;

  // bookmark toggle button (state from localStorage)
  const saved = bookmarks.has(post.id);
  const bmBtn = el(
    "button",
    { class: "art-bookmark" + (saved ? " on" : "") },
    el("span", {}, "★"),
    el("span", { class: "bm-label" }, saved ? "저장됨" : "북마크")
  );
  bmBtn.addEventListener("click", () => {
    const on = bookmarks.toggle(post.id);
    bmBtn.classList.toggle("on", on);
    bmBtn.querySelector(".bm-label").textContent = on ? "저장됨" : "북마크";
  });

  const back = el("a", { class: "art-back", href: "blog.html" }, "←", " 블로그로");

  const meta = el(
    "div",
    { class: "art-meta" },
    el("span", { class: "badge cat" }, post.cat),
    el("span", { class: `badge status ${post.statusClass}` }, post.status)
  );

  const sub = el(
    "div",
    { class: "art-sub" },
    el("span", {}, `${post.formattedDate} · ${post.readLabel}`),
    bmBtn
  );

  // body is trusted authored HTML (from our own data file)
  const body = el("div", { class: "art-body", html: post.body });

  const tags = el(
    "div",
    { class: "art-tags" },
    post.tags.map((t) => el("span", {}, t))
  );

  const nav = el("nav", { class: "art-nav" }, navLink(newer, "prev"), navLink(older, "next"));

  mount(
    root,
    back,
    meta,
    el("h1", { class: "art-title" }, post.title),
    sub,
    body,
    tags,
    nav
  );
}

function navLink(post, dir) {
  const label = dir === "prev" ? "이전 글" : "다음 글";
  if (!post) {
    return el("a", { class: `${dir} disabled`, "aria-disabled": "true" },
      el("span", { class: "dir" }, label),
      el("span", { class: "ttl" }, "—")
    );
  }
  return el(
    "a",
    { class: dir, href: `#${encodeURIComponent(post.id)}` },
    el("span", { class: "dir" }, label),
    el("span", { class: "ttl" }, post.title)
  );
}
