// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");
if (navToggle) {
  navToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

// Active link on scroll
const sections = [...document.querySelectorAll("section[id]")];
const links = [...document.querySelectorAll(".nav-menu a[href^='#']")];
const setActive = () => {
  const y = window.scrollY + 100;
  let current = "";
  sections.forEach(sec => { if (y >= sec.offsetTop) current = sec.id; });
  links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
};
window.addEventListener("scroll", setActive);
setActive();

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Theme toggle (light/dark) with persistence
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") root.classList.add("light");
document.querySelectorAll(".theme-toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    root.classList.toggle("light");
    localStorage.setItem("theme", root.classList.contains("light") ? "light" : "dark");
  });
});

// Back to top
const toTop = document.querySelector(".to-top");
window.addEventListener("scroll", () => {
  if (window.scrollY > 600) toTop.classList.add("show"); else toTop.classList.remove("show");
});
toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Dynamic year in footer
document.getElementById("year").textContent = new Date().getFullYear();
