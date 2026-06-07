// portfolio.js — the slideshow page.
// Two responsibilities:
//   1) Render the data-driven slides (about / skills / certs / projects / outro)
//      from profile.js — add an entry there and it appears here automatically.
//   2) Drive the deck with a Carousel class (scroll-snap + IntersectionObserver
//      reveals + dot nav + progress bar + keyboard navigation).

import { $, $$, el, mount } from "../lib/dom.js";
import { mountTopbar } from "../components/topbar.js";
import {
  profile,
  aboutCards,
  skillGroups,
  certifications,
  projects,
  links,
} from "../data/profile.js";

mountTopbar("portfolio");

/* ---------------- data-driven slide content ---------------- */

function renderAbout() {
  mount(
    $("#aboutGrid"),
    aboutCards.map((card, i) =>
      el("div", { class: "info-card reveal", style: `--d:${240 + i * 60}ms` },
        el("div", { class: "lab" }, card.label),
        el("div", { class: "val" }, card.value),
        el("div", { class: "desc" }, card.desc)
      )
    )
  );
}

function renderSkills() {
  mount(
    $("#skillCols"),
    skillGroups.map((group, gi) =>
      el(
        "div",
        { class: "skill-group reveal", style: `--d:${180 + gi * 80}ms` },
        el("p", { class: "sg-title" }, el("span", { class: "i" }, "›"), ` ${group.title}`),
        ...group.skills.map((skill, si) =>
          el(
            "div",
            { class: "skill-row" },
            el(
              "div",
              { class: "top" },
              el("span", { class: "nm" }, skill.name),
              el("span", { class: "lv" }, skill.note)
            ),
            el(
              "div",
              { class: "bar" },
              el("div", {
                class: "bar-fill",
                style: `--val:${skill.level}%;--bd:${0.2 + si * 0.1}s`,
              })
            )
          )
        )
      )
    )
  );
}

function renderCerts() {
  mount(
    $("#certList"),
    certifications.map((cert, i) => {
      const earned = cert.status === "취득";
      return el(
        "div",
        { class: "cert reveal", style: `--d:${220 + i * 60}ms` },
        el("div", { class: "seal" }, cert.seal),
        el("div", { class: "c-main" },
          el("div", { class: "c-name" }, cert.name),
          el("div", { class: "c-org" }, cert.org)
        ),
        el("span", { class: `c-stat ${earned ? "got" : "prep"}` }, cert.status)
      );
    })
  );
}

function renderProjects() {
  mount(
    $("#projList"),
    projects.map((proj, i) =>
      el(
        "div",
        { class: "proj reveal", style: `--d:${220 + i * 80}ms` },
        el("div", { class: "p-idx" }, proj.code),
        el("div", { class: "p-name" }, proj.name),
        el("div", { class: "p-desc" }, proj.desc),
        el("div", { class: "p-tech" }, proj.tech.map((t) => el("span", {}, t)))
      )
    )
  );
}

function renderOutro() {
  const github = links.find((l) => l.icon === "github");
  mount(
    $("#outLinks"),
    el("a", { href: github ? github.url : "#", target: "_blank", rel: "noopener" }, "GitHub ↗"),
    el("a", { href: `mailto:${profile.email}` }, "Email ↗"),
    el("a", { href: "blog.html" }, "Blog 둘러보기 →")
  );
}

/* ---------------- the deck controller ---------------- */

class Carousel {
  constructor(scroller) {
    this.scroller = scroller;
    this.slides = $$(".slide", scroller);
    this.dotsBox = $("#pfDots");
    this.progress = $("#pfProgress");
    this.activeIndex = 0;

    this._buildDots();
    this._observeReveals();
    this._bindScroll();
    this._bindKeys();

    // first slide visible immediately
    this.slides[0].classList.add("in-view");
    this._setActive(0);
  }

  _buildDots() {
    mount(
      this.dotsBox,
      this.slides.map((slide, i) =>
        el("button", {
          dataset: { go: String(i) },
          "aria-label": slide.dataset.label || `Slide ${i + 1}`,
          title: slide.dataset.label || "",
          onClick: () => this.goTo(i),
        })
      )
    );
  }

  _observeReveals() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { root: this.scroller, threshold: 0.35 }
    );
    this.slides.forEach((slide) => io.observe(slide));
  }

  _bindScroll() {
    this.scroller.addEventListener(
      "scroll",
      () => {
        const view = this.scroller;
        const h = view.clientHeight || 1;
        const max = view.scrollHeight - h;
        const pct = max > 0 ? (view.scrollTop / max) * 100 : 0;
        this.progress.style.width = `${pct}%`;
        this._setActive(Math.round(view.scrollTop / h));
      },
      { passive: true }
    );
  }

  _bindKeys() {
    window.addEventListener("keydown", (e) => {
      const keys = ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"];
      if (!keys.includes(e.key)) return;
      e.preventDefault();
      if (e.key === "ArrowDown" || e.key === "PageDown") this.goTo(this.activeIndex + 1);
      else if (e.key === "ArrowUp" || e.key === "PageUp") this.goTo(this.activeIndex - 1);
      else if (e.key === "Home") this.goTo(0);
      else if (e.key === "End") this.goTo(this.slides.length - 1);
    });
  }

  _setActive(index) {
    this.activeIndex = Math.max(0, Math.min(index, this.slides.length - 1));
    $$("button", this.dotsBox).forEach((dot, i) =>
      dot.classList.toggle("is-active", i === this.activeIndex)
    );
  }

  goTo(index) {
    const target = Math.max(0, Math.min(index, this.slides.length - 1));
    this.slides[target].scrollIntoView({ behavior: "smooth" });
  }
}

/* ---------------- boot ---------------- */
renderAbout();
renderSkills();
renderCerts();
renderProjects();
renderOutro();
new Carousel($("#view-portfolio"));
