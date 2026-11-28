// =========================================================
// Mobile menu
// =========================================================
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

// Opens the menu if it is closed, closes it if it is open
function toggleMenu() {
  const isOpen = nav.classList.toggle("is-open");

  // Tell screen readers whether the menu is open
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");

  // Stop the page behind the menu from scrolling
  document.body.classList.toggle("menu-open", isOpen);
}

menuButton.addEventListener("click", toggleMenu);

// Close the menu when a link inside it is clicked
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (nav.classList.contains("is-open")) {
      toggleMenu();
    }
  });
});

// Close the menu with the Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    toggleMenu();
    menuButton.focus();
  }
});

// =========================================================
// Header: show a thin line under it once the page is scrolled
// =========================================================
const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 0);
});
