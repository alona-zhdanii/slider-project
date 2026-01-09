const tabs = document.querySelectorAll(".tab");
const panes = document.querySelectorAll(".pane");
const underline = document.querySelector(".tabs__underline");

function setActive(tabName) {
  // tabs
  tabs.forEach((t) => {
    const isActive = t.dataset.tab === tabName;
    t.classList.toggle("is-active", isActive);
    t.setAttribute("aria-selected", String(isActive));
  });

  // underline position
  const idx = [...tabs].findIndex((t) => t.dataset.tab === tabName);
  underline.style.transform = `translateX(${idx * 100}%)`;

  // panes
  panes.forEach((p) => {
    const isActive = p.dataset.pane === tabName;
    p.classList.toggle("is-active", isActive);
  });

  // animate ring in active pane
  const activePane = document.querySelector(`.pane.is-active`);
  if (activePane) {
    const ring = activePane.querySelector(".ring");
    if (ring) animateRing(ring);
  }
}

function animateRing(ringEl) {
  const score = Number(ringEl.dataset.score || 0); // 0..10
  const percent = Math.min(score * 10, 92); // максимум 92%

  const fg = ringEl.querySelector(".ring__fg");
  const r = fg.getAttribute("r");
  const radius = Number(r);
  const circumference = 2 * Math.PI * radius;

  fg.style.strokeDasharray = String(circumference);
  // старт з "порожнього"
  fg.style.strokeDashoffset = String(circumference);

  // анімація до потрібного %
  const targetOffset = circumference * (1 - percent / 100);

  fg.style.transition = "none";
  fg.getBoundingClientRect(); // reflow
  fg.style.transition = "stroke-dashoffset 700ms ease";

  requestAnimationFrame(() => {
    fg.style.strokeDashoffset = String(targetOffset);
  });
}

// click tabs
tabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    const name = tab.dataset.tab;
    history.replaceState(null, "", `#${name}`);
    setActive(name);
  });
});

// open by hash
function initFromHash() {
  const hash = (location.hash || "#info").replace("#", "").trim();
  const allowed = ["info", "ratings", "buy"];
  setActive(allowed.includes(hash) ? hash : "info");
}

window.addEventListener("hashchange", initFromHash);
initFromHash();