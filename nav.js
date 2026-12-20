// ===== Phone menu: the three-line button opens / closes the links =====
(function () {
  const h = document.querySelector("header"), btn = h && h.querySelector(".menu-btn"), nav = h && h.querySelector("nav");
  if (!btn || !nav) return;
  let openAt = 0;
  function set(open) {
    h.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) openAt = scrollY;
  }
  btn.addEventListener("click", function (e) { e.stopPropagation(); set(!h.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
  document.addEventListener("click", function (e) { if (!h.contains(e.target)) set(false); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  addEventListener("scroll", function () { if (h.classList.contains("open") && Math.abs(scrollY - openAt) > 60) set(false); }, { passive: true });
  addEventListener("resize", function () { if (innerWidth > 800) set(false); });

  // services (touch screens): first tap shows the black note, second tap follows the link
  const touch = matchMedia("(hover: none)");
  document.addEventListener("click", function (e) {
    const a = e.target.closest && e.target.closest("#help .ly-layer");
    document.querySelectorAll("#help .ly-layer.show").forEach(function (l) { if (l !== a) l.classList.remove("show"); });
    if (!a || !touch.matches || innerWidth > 800) return;
    if (!a.classList.contains("show")) { e.preventDefault(); a.classList.add("show"); }
  });
})();
