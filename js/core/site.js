const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

if (navToggle && nav) {
  const navBreakpoint = Number(navToggle.dataset.navBreakpoint) || 760;

  const closeNav = () => {
    navToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  };

  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (!nav.classList.contains("is-open")) return;
    if (nav.contains(target) || navToggle.contains(target)) return;
    closeNav();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > navBreakpoint) {
      closeNav();
    }
  });
}

const papersDialog = document.getElementById("whitepapers-modal");
const papersOpenButtons = document.querySelectorAll("[data-papers-open]");

if (papersDialog instanceof HTMLDialogElement && papersOpenButtons.length) {
  const papersClose = papersDialog.querySelector("[data-papers-close]");
  let papersOpener = null;

  const openPapers = (trigger) => {
    if (papersDialog.open) return;
    papersOpener = trigger;
    papersDialog.showModal();
    document.documentElement.classList.add("modal-open");
    if (papersClose) papersClose.focus();
  };

  const cleanupPapers = () => {
    if (papersDialog.open) return;
    document.documentElement.classList.remove("modal-open");
    const opener = papersOpener;
    papersOpener = null;
    if (opener) {
      window.setTimeout(() => opener.focus({ preventScroll: true }), 0);
    }
  };

  const closePapers = () => {
    if (!papersDialog.open) return;
    papersDialog.close();
    cleanupPapers();
  };

  papersOpenButtons.forEach((button) => {
    button.addEventListener("click", () => openPapers(button));
  });

  if (papersClose) {
    papersClose.addEventListener("click", closePapers);
  }

  papersDialog.addEventListener("click", (event) => {
    if (event.target === papersDialog) closePapers();
  });

  papersDialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusables = papersDialog.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  papersDialog.addEventListener("close", cleanupPapers);
  papersDialog.addEventListener("cancel", () => {
    window.setTimeout(cleanupPapers, 0);
  });
}

document.querySelectorAll("[data-current-year]").forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});
