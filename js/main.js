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

// =========================================================
// Intro: typing effect
// =========================================================
const typingGhost = document.querySelector(".typing-ghost");
const typingText = document.querySelector(".typing-text");

// People who turn off animations see the full text straight away
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (reduceMotion) {
  typingText.innerHTML = typingGhost.innerHTML;
} else {
  // Split the title into parts: plain text, the colored name, and the line break
  const parts = Array.from(typingGhost.childNodes).map((node) => ({
    isLineBreak: node.nodeName === "BR",
    text: node.textContent.replace(/\s+/g, " "), // turn line breaks and extra spaces into one space
    className: node.className || "", // e.g. "text-accent" for the name
  }));

  // Types the parts one after the other
  function typePart(index) {
    if (index >= parts.length) return; // finished

    const part = parts[index];

    if (part.isLineBreak) {
      typingText.appendChild(document.createElement("br"));
      typePart(index + 1);
      return;
    }

    // Each part gets its own <span>, so the name keeps its color
    const span = document.createElement("span");
    span.className = part.className;
    typingText.appendChild(span);

    let letterCount = 0;

    function typeNextLetter() {
      span.textContent = part.text.slice(0, letterCount);
      letterCount++;

      if (letterCount <= part.text.length) {
        setTimeout(typeNextLetter, 60); // speed: 60ms per letter
      } else {
        typePart(index + 1); // move on to the next part
      }
    }

    typeNextLetter();
  }

  setTimeout(() => typePart(0), 500); // short pause before typing starts
}
