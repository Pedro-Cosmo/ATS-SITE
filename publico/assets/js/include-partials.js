const setupHeaderMenu = () => {
  const header = document.querySelector(".header");
  if (!header) return;
  const toggle = header.querySelector(".menu-toggle");
  const dropdowns = [...header.querySelectorAll(".dropdown")];
  const setDropdown = (drop, open) => {
    drop.classList.toggle("open", open);
    drop.querySelector(".dropbtn").setAttribute("aria-expanded", String(open));
  };
  const closeDropdowns = () => dropdowns.forEach((drop) => setDropdown(drop, false));
  const closeMenu = () => {
    header.classList.remove("menu-open");
    toggle?.setAttribute("aria-expanded", "false");
    closeDropdowns();
  };
  toggle?.addEventListener("click", () => {
    const open = header.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(open));
    if (!open) closeDropdowns();
  });
  dropdowns.forEach((drop, index) => {
    const button = drop.querySelector(".dropbtn");
    const submenu = drop.querySelector(".submenu");
    submenu.id = "submenu-" + (index + 1);
    button.type = "button";
    button.setAttribute("aria-controls", submenu.id);
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      const open = !drop.classList.contains("open");
      closeDropdowns();
      setDropdown(drop, open);
    });
    drop.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse" || window.matchMedia("(max-width: 800px)").matches) return;
      closeDropdowns();
      setDropdown(drop, true);
    });
    drop.addEventListener("pointerleave", () => {
      if (!drop.contains(document.activeElement)) setDropdown(drop, false);
    });
    drop.addEventListener("focusout", (event) => {
      if (!drop.contains(event.relatedTarget)) setDropdown(drop, false);
    });
  });
  header.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const drop = event.target.closest(".dropdown.open");
    if (drop) {
      setDropdown(drop, false);
      drop.querySelector(".dropbtn").focus();
    } else if (header.classList.contains("menu-open")) {
      closeMenu();
      toggle?.focus();
    }
  });
  header.querySelectorAll(".menu a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) closeMenu();
  });
  header.addEventListener("focusout", (event) => {
    if (!header.contains(event.relatedTarget)) closeMenu();
  });
  window.matchMedia("(max-width: 800px)").addEventListener("change", closeMenu);
};

document.addEventListener("DOMContentLoaded", () => {
  const includes = Array.from(document.querySelectorAll("[data-include]"));
  const tasks = includes.map(async (el) => {
    const path = el.getAttribute("data-include");
    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error(`Failed to fetch ${path}`);
      const text = await res.text();
      el.innerHTML = text;
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Include error:", path, err);
    }
  });

  Promise.all(tasks).then(() => {
    setupHeaderMenu();
  });
});
