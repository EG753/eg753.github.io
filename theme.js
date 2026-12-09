(() => {
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const key = "eynat-gur-theme";
  try {
    const saved = localStorage.getItem(key);
    if (saved === "dark" || saved === "light") root.dataset.theme = saved;
  } catch { /* The theme also works with browser storage disabled. */ }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme-switch");
    const currentTheme = () => root.dataset.theme || (system.matches ? "dark" : "light");
    const labelButton = () => {
      const label = currentTheme() === "dark" ? "Switch to light mode" : "Switch to dark mode";
      button.setAttribute("aria-label", label);
      button.title = label;
    };
    button.addEventListener("click", () => {
      root.dataset.theme = currentTheme() === "dark" ? "light" : "dark";
      try { localStorage.setItem(key, root.dataset.theme); } catch { /* Session only. */ }
      labelButton();
    });
    labelButton();
    system.addEventListener("change", labelButton);
    button.hidden = false;

    const links = Array.from(document.querySelectorAll("nav a"));
    const sections = links.map(link => document.getElementById(link.hash.slice(1)));
    const markSection = () => {
      const headerBottom = document.querySelector(".masthead").getBoundingClientRect().bottom;
      let active = -1;
      sections.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= headerBottom + 45) active = index;
      });
      if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) active = sections.length - 1;
      links.forEach((link, index) => {
        if (index === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    markSection();
    window.addEventListener("scroll", markSection, { passive: true });
    window.addEventListener("resize", markSection);
  });
})();
