// mypage.js — profile / links page, rendered entirely from data.
// Demonstrates: data-driven DOM building, array mapping, requestAnimationFrame
// count-up animation, and reading derived numbers from the posts dataset.

import { $, el, mount } from "../lib/dom.js";
import { animateCount } from "../lib/util.js";
import { mountTopbar } from "../components/topbar.js";
import { rawPosts } from "../data/posts.js";
import { profile, links, studySites, projects, certifications, icons } from "../data/profile.js";

mountTopbar("mypage");

/* ---- profile header ---- */
$("#myAvatar").textContent = profile.initial;
$("#myName").textContent = profile.name;
$("#myRole").textContent = profile.role;

const email = $("#myEmail");
email.textContent = profile.email;
email.href = `mailto:${profile.email}`;

$("#myBio").textContent = profile.bio;

/* ---- stats (computed from data, animated up) ---- */
const earnedCerts = certifications.filter((c) => c.status === "취득").length;
const stats = [
  { value: rawPosts.length, label: "Posts" },
  { value: projects.length, label: "Projects" },
  { value: earnedCerts, label: "Certs" },
];

const statNodes = stats.map((stat) => {
  const number = el("div", { class: "n" }, "0");
  number.dataset.to = String(stat.value);
  return el("div", { class: "stat" }, number, el("div", { class: "l" }, stat.label));
});
mount($("#myStats"), statNodes);
// kick off the count-up
statNodes.forEach((node) => {
  const n = node.querySelector(".n");
  animateCount(n, Number(n.dataset.to));
});

/* ---- links (GitHub, 기말고사 팀과제) ---- */
mount(
  $("#linkList"),
  links.map((link) =>
    el(
      "a",
      { class: "link-row", href: link.url, target: "_blank", rel: "noopener" },
      el("span", { class: "lr-ic", "aria-hidden": "true", html: icons[link.icon] || "" }),
      el("span", { class: "lr-text" },
        el("span", { class: "lr-title" }, link.title),
        el("span", { class: "lr-sub" }, link.sub)
      ),
      el("span", { class: "lr-arr" }, "↗")
    )
  )
);

/* ---- study sites (3 placeholders → naver) ---- */
mount(
  $("#studyGrid"),
  studySites.map((site) =>
    el(
      "a",
      { class: "study-card", href: site.url, target: "_blank", rel: "noopener" },
      el("span", { class: "sc-num" }, site.num),
      el("span", { class: "sc-title" }, site.title),
      el("span", { class: "sc-arr" }, "↗")
    )
  )
);
