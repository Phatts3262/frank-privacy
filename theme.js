// Runs before the page is drawn: picks light or dark, and the sky for the visitor's own hour.
(() => {
  const root = document.documentElement;
  const dark = window.matchMedia("(prefers-color-scheme: dark)");
  let chosen = null;
  try { chosen = sessionStorage.getItem("theme"); } catch { /* Storage can be off. The visitor's own setting still works. */ }
  const show = (theme) => { root.dataset.theme = theme; };
  const hour = new Date().getHours();
  root.classList.add("js");
  root.dataset.sky = hour >= 5 && hour < 10 ? "morning" : hour >= 10 && hour < 17 ? "day" : hour >= 17 && hour < 21 ? "evening" : "night";
  show(chosen === "light" || chosen === "dark" ? chosen : dark.matches ? "dark" : "light");
  dark.addEventListener("change", (event) => { if (!chosen) show(event.matches ? "dark" : "light"); });

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".lightswitch");
    if (!button) return;
    chosen = root.dataset.theme === "dark" ? "light" : "dark";
    try { sessionStorage.setItem("theme", chosen); } catch { /* As above. */ }
    const box = button.getBoundingClientRect();
    root.style.setProperty("--lx", `${box.left + box.width / 2}px`);
    root.style.setProperty("--ly", `${box.top + box.height / 2}px`);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) show(chosen);
    else document.startViewTransition(() => show(chosen));
  });
})();
