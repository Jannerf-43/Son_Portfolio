// index.js — landing page. Hover is pure CSS; clicking a panel plays the
// "flood" animation and then navigates to that section.
// Demonstrates: event handling (click + keyboard), classList, setTimeout.

import { $, $$ } from "../lib/dom.js";
import { mountTopbar } from "../components/topbar.js";

mountTopbar("index");

const panels = $("#panels");

function choose(panel) {
  if (panels.classList.contains("selecting")) return; // ignore double clicks
  panels.classList.add("selecting");
  panel.classList.add("selected");
  const dest = panel.dataset.dest;
  // wait for the flood animation, then go
  setTimeout(() => {
    window.location.href = dest;
  }, 640);
}

$$(".panel").forEach((panel) => {
  panel.addEventListener("click", () => choose(panel));
  // keyboard accessibility: panels behave like links
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(panel);
    }
  });
});
