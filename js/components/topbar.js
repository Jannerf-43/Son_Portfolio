// topbar.js — the shared navigation bar, built in code and reused on every
// page. Pass the current page key so the matching link gets highlighted.
// Demonstrates a reusable DOM component + data-driven rendering.

import { el, mount } from "../lib/dom.js";

const NAV = [
  { key: "blog",      label: "Blog",      href: "blog.html" },
  { key: "portfolio", label: "Portfolio", href: "portfolio.html" },
  { key: "mypage",    label: "Mypage",    href: "mypage.html" },
];

/**
 * mountTopbar(active) — render the header into <div id="topbar-root">.
 * @param {string} active - one of "index" | "blog" | "portfolio" | "mypage"
 */
export function mountTopbar(active = "index") {
  const root = document.getElementById("topbar-root");
  if (!root) return;

  const brand = el(
    "a",
    { class: "brand", href: "index.html", "aria-label": "홈으로" },
    "Jannerf",
    el("span", { class: "dot" }, "."),
    el("span", { class: "tld" }, "Blog")
  );

  const nav = el(
    "nav",
    { class: "nav-links", "aria-label": "주요 메뉴" },
    NAV.map((item) =>
      el("a", {
        class: item.key === active ? "is-active" : "",
        href: item.href,
        html: item.label,
        "aria-current": item.key === active ? "page" : null,
      })
    )
  );

  const header = el("header", { class: "topbar" }, brand, nav);
  mount(root, header);
}
