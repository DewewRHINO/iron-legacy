// Language links use normal navigation so the entire page and browser history stay in sync.
(function () {
  const button = document.getElementById("toggle-main-menu-mobile");
  const menu = document.getElementById("main-menu-mobile");
  if (!button || !menu) return;

  const background = document.querySelectorAll(
    ".header .logo, .header .logo-mobile, .language-toggle, main, footer"
  );

  function setMenuOpen(open) {
    button.setAttribute("aria-expanded", String(open));
    button.classList.toggle("is-active", open);
    menu.classList.toggle("open", open);
    menu.inert = !open;
    document.body.classList.toggle("lock-scroll", open);
    background.forEach((element) => { element.inert = open; });

    if (open) {
      menu.scrollTop = 0;
      menu.querySelector("a").focus({ preventScroll: true });
    }
  }

  button.addEventListener("click", () => setMenuOpen(!menu.classList.contains("open")));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setMenuOpen(false);
      button.focus();
    }
  });

  // Avoid restoring an open overlay on Back or after rotating to desktop width.
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  window.matchMedia("(min-width: 992px)").addEventListener("change", (event) => {
    if (event.matches) setMenuOpen(false);
  });
})();
