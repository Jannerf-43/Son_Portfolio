// blog.js — the blog list page. Connects the BlogStore to the DOM.
// Demonstrates: class usage, array data processing, lots of DOM manipulation,
// and event handling (click / input / keyboard), plus a debounced search and
// localStorage-backed bookmarks.

import { $, $$, el, mount, escapeHtml } from "../lib/dom.js";
import { debounce } from "../lib/util.js";
import { mountTopbar } from "../components/topbar.js";
import { rawPosts } from "../data/posts.js";
import { BlogStore } from "../models/BlogStore.js";
import { bookmarks } from "../lib/bookmarks.js";

mountTopbar("blog");

const store = new BlogStore(rawPosts);

/* ---------- header text per current view ---------- */
function headData() {
  if (store.isSearching) {
    return { eyebrow: "Search", title: "검색 결과", note: `"${store.query.trim()}" 에 대한 결과`, showAll: false };
  }
  const { type, value } = store.filter;
  const map = {
    latest:     { eyebrow: "Recently Posted", title: "Latest Update", note: "가장 최근에 올라온 글들", showAll: true },
    all:        { eyebrow: "Archive",         title: "전체 글",        note: "지금까지 쓴 모든 글",     showAll: false },
    status:     { eyebrow: "Status",          title: value,           note: `'${value}' 상태의 글 모음`,    showAll: false },
    category:   { eyebrow: "Category",        title: value,           note: `'${value}' 카테고리의 글 모음`, showAll: false },
    tag:        { eyebrow: "Tag",             title: `#${value}`,     note: `'${value}' 태그가 달린 글`,    showAll: false },
    bookmarked: { eyebrow: "Saved",           title: "저장한 글",      note: "북마크해 둔 글 모음",          showAll: false },
  };
  return map[type] || map.all;
}

/* ---------- renderers ---------- */
function renderHead() {
  const h = headData();
  const list = store.visiblePosts;
  const eyebrow = el("div", { class: "eyebrow" }, el("span", { class: "pulse" }), h.eyebrow);
  const heading = el(
    "div",
    {},
    el("h1", {}, h.title),
    el("p", { class: "count-line" }, `${h.note} · 총 ${list.length}편`)
  );
  const head = el("div", { class: "h" }, heading);

  if (h.showAll) {
    head.append(
      el(
        "button",
        { class: "link-btn", onClick: () => store.setFilter("all") },
        "전체 글 보기 ",
        el("span", { class: "arr" }, "→")
      )
    );
  }
  mount($("#blogHead"), eyebrow, head);
}

function postCard(post, i) {
  const saved = bookmarks.has(post.id);

  const bm = el("button", {
    class: "bm" + (saved ? " on" : ""),
    "aria-label": "북마크",
    title: "북마크",
    html: "★",
  });
  // bookmark toggle must NOT trigger the card navigation
  bm.addEventListener("click", (e) => {
    e.stopPropagation();
    const on = bookmarks.toggle(post.id);
    bm.classList.toggle("on", on);
    if (store.filter.type === "bookmarked") render(); // drop it from the list live
  });

  const card = el(
    "article",
    { class: "post-card", dataset: { id: post.id }, style: `--d:${i * 55}ms` },
    el(
      "div",
      { class: "post-meta" },
      el("span", { class: "badge cat" }, post.cat),
      el("span", { class: `badge status ${post.statusClass}` }, post.status),
      bm
    ),
    el("h3", {}, post.title),
    el("p", {}, post.excerpt),
    el(
      "div",
      { class: "post-foot" },
      el("span", {}, post.formattedDate),
      el("span", { class: "tags" }, post.tags.slice(0, 3).map((t) => el("span", {}, t)))
    ),
    el("span", { class: "read-more" }, "자세히 보기 ", el("span", { class: "arr" }, "→"))
  );

  // whole card is clickable → open the article page (id passed via the hash,
  // which survives static-host URL rewrites/redirects)
  card.addEventListener("click", () => {
    window.location.href = `post.html#${encodeURIComponent(post.id)}`;
  });
  return card;
}

function renderPosts() {
  const list = store.visiblePosts;
  const box = $("#postList");
  if (list.length === 0) {
    mount(
      box,
      el("div", { class: "empty" },
        el("div", { class: "big" }, "🔍"),
        el("span", { html: "조건에 맞는 글이 아직 없어요.<br/>다른 카테고리나 검색어를 시도해 보세요." })
      )
    );
    return;
  }
  mount(box, list.map(postCard));
}

function renderCounts() {
  const c = store.counts;
  $$("[data-count]").forEach((node) => {
    node.textContent = c[node.dataset.count] ?? 0;
  });
  const bmCount = $("#bmCount");
  if (bmCount) bmCount.textContent = bookmarks.size;
}

function syncSidebar() {
  const searching = store.isSearching;
  $$(".filter-btn").forEach((btn) => {
    const active =
      !searching &&
      btn.dataset.ft === store.filter.type &&
      (btn.dataset.ft === "latest" || btn.dataset.ft === "bookmarked" || btn.dataset.fv === store.filter.value);
    btn.classList.toggle("is-active", active);
  });
  // tag-cloud active state
  $$("#tagCloud .tag").forEach((t) => {
    t.classList.toggle("is-active", !searching && store.filter.type === "tag" && store.filter.value === t.dataset.tag);
  });
}

function renderTagCloud() {
  const box = $("#tagCloud");
  if (!box) return;
  const tags = store.tagCloud.map(([tag, count]) =>
    el(
      "button",
      {
        class: "tag",
        dataset: { tag },
        title: `${count}개의 글`,
        onClick: () => store.setFilter("tag", tag),
      },
      `#${tag}`,
      el("i", {}, count)
    )
  );
  mount(box, tags);
}

// master re-render (called by the store subscription)
function render() {
  renderHead();
  renderPosts();
  renderCounts();
  syncSidebar();
}

/* ---------- wiring ---------- */
// sidebar filter buttons (전체 / 공부중·성과 / 자격증·학습·프로젝트 / 저장)
$$(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    store.setFilter(btn.dataset.ft, btn.dataset.fv || "");
    closeSidebar();
  });
});

// debounced search input + clear button
const searchInput = $("#search");
const searchClear = $("#searchClear");
const runSearch = debounce((value) => store.setQuery(value), 180);
searchInput.addEventListener("input", (e) => {
  const value = e.target.value;
  searchClear.style.display = value ? "inline-flex" : "none";
  runSearch(value);
});
searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchClear.style.display = "none";
  store.setFilter("latest");
  searchInput.focus();
});
// Esc clears the search
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && searchInput.value) {
    searchInput.value = "";
    searchClear.style.display = "none";
    store.setFilter("latest");
  }
});

// mobile sidebar drawer
function openSidebar() { document.body.classList.add("sidebar-open"); }
function closeSidebar() { document.body.classList.remove("sidebar-open"); }
$("#menuToggle")?.addEventListener("click", openSidebar);
$("#sideScrim")?.addEventListener("click", closeSidebar);

// re-render whenever the store changes, then do the first paint
store.subscribe(render);
renderTagCloud();

// colour the little category swatches (cosmetic)
const SWATCH = { 자격증: "#c2410c", 학습: "#0e7490", 프로젝트: "#7c3aed" };
$$(".filter-btn[data-ft='category'] .swatch").forEach((sw) => {
  const value = sw.closest(".filter-btn").dataset.fv;
  sw.style.color = SWATCH[value] || "var(--accent)";
});

render();
