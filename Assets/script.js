const root = document.documentElement;
root.classList.add("js");

// Light and dark theme
function savedTheme() {
  try { return localStorage.getItem("theme"); } catch (e) { return null; }
}
if (savedTheme() === "dark") root.dataset.theme = "dark";

document.querySelector("#theme").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Typing effect
const typed = document.querySelector("#typed");
const phrases = ["web developer in training", "human physiology graduate", "curious about data"];
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let phrase = 0;
  let length = 0;
  let deleting = false;
  (function type() {
    length += deleting ? -1 : 1;
    typed.textContent = phrases[phrase].slice(0, length);
    let wait = deleting ? 40 : 80;
    if (!deleting && length === phrases[phrase].length) {
      deleting = true;
      wait = 1500;
    } else if (deleting && length === 0) {
      deleting = false;
      phrase = (phrase + 1) % phrases.length;
    }
    setTimeout(type, wait);
  })();
}

// Project filters
const filters = document.querySelectorAll("[data-filter]");
filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach((b) => b.setAttribute("aria-pressed", b === button));
    document.querySelectorAll(".card").forEach((card) => {
      card.hidden = filter !== "all" && !card.dataset.tags.split(" ").includes(filter);
      card.classList.add("visible");
    });
  });
});

// Copy email
const copy = document.querySelector("#copy");
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copy.dataset.email);
    copy.textContent = "Copied!";
  } catch (e) {
    copy.textContent = copy.dataset.email;
  }
});

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
});
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));