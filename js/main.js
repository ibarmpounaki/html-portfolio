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

// =========================================================
// Selected projects: build one block per project from data.js
// =========================================================
const projectList = document.querySelector("#project-list");

// Small play icon for video links
const playIcon = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4l15 8-15 8z"/></svg>`;

projects.forEach((project) => {
  // Video projects get a button that opens the video on this page.
  // Other projects get a normal link that opens in a new tab.
  const projectLink = project.isVideo
    ? `<button class="btn btn-accent project-link js-open-video" type="button"
               data-video="${project.linkUrl}" data-title="${project.title}">
         ${playIcon}
         ${project.linkText}
         <span class="visually-hidden">: ${project.title}</span>
       </button>`
    : `<a class="btn btn-accent project-link" href="${project.linkUrl}" target="_blank" rel="noopener">
         ${project.linkText}
         <span class="visually-hidden">: ${project.title} (opens in a new tab)</span>
       </a>`;

  projectList.innerHTML += `
    <article class="project">
      <div class="project-image">
        <!-- If the image is missing, it is removed and a placeholder shows instead -->
        <img src="${project.image}" alt="${project.imageAlt}" loading="lazy" onerror="this.remove()">
      </div>

      <div class="project-info">
        <p class="project-type">${project.type}</p>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-tech">${project.tech}</p>
        <p class="project-description">${project.description}</p>

        ${projectLink}
      </div>
    </article>
  `;
});

// =========================================================
// About me: text and timeline from data.js
// =========================================================
document.querySelector("#about-text").textContent = aboutText;

const timelineList = document.querySelector("#timeline-list");

timeline.forEach((station) => {
  timelineList.innerHTML += `
    <li class="station">
      <p class="station-years">${station.years}</p>
      <h4 class="station-role">${station.role}</h4>
      <p class="station-place">${station.place}</p>
      <p class="station-description">${station.description}</p>
    </li>
  `;
});

// =========================================================
// Tech stack: one column per group, from data.js
// =========================================================
const techGroups = document.querySelector("#tech-groups");

techStack.forEach((group) => {
  // Build the list items of this group first
  let itemsHtml = "";

  group.items.forEach((item) => {
    itemsHtml += `
      <li class="tech-item">
        <span class="tech-icon" aria-hidden="true">
          <span>${item.name.charAt(0)}</span>
          <img src="${item.icon}" alt="" loading="lazy" onerror="this.remove()">
        </span>
        <span>
          <span class="tech-name">${item.name}</span>
          <span class="tech-note">${item.note}</span>
        </span>
      </li>
    `;
  });

  // Then add the whole column
  techGroups.innerHTML += `
    <div class="tech-group">
      <h3 class="tech-group-title">${group.group}</h3>
      <ul class="tech-list">${itemsHtml}</ul>
    </div>
  `;
});

// =========================================================
// Publications: one card per paper, from data.js
// =========================================================
const publicationList = document.querySelector("#publication-list");

publications.forEach((paper, index) => {
  // Make your name bold in the list of authors
  const authors = paper.authors.replace(myName, `<strong>${myName}</strong>`);

  // Only show the project link if the paper has a project
  const projectLink = paper.project
    ? `<a class="paper-project" href="#projects">See the project: ${paper.project}</a>`
    : "";

  publicationList.innerHTML += `
    <li class="paper">
      <p class="paper-year">${paper.year}</p>

      <div class="paper-info">
        ${projectLink}
        <h3 class="paper-title">${paper.title}</h3>
        <p class="paper-meta">${paper.venue}</p>
        <p class="paper-meta">${authors}</p>

        <button class="summary-toggle" type="button" aria-expanded="false" aria-controls="summary-${index}">
          <span class="summary-label">Read summary</span>
          <span class="summary-arrow" aria-hidden="true">▾</span>
        </button>

        <div class="paper-summary" id="summary-${index}" hidden>
          <p>${paper.summary}</p>
        </div>
      </div>

      <div class="paper-actions">
        <a class="btn btn-accent" href="${paper.paperUrl}" target="_blank" rel="noopener">
          Read the paper<span class="visually-hidden"> (opens in a new tab)</span>
        </a>
        <a class="btn btn-outline" href="${paper.doiUrl}" target="_blank" rel="noopener">
          DOI<span class="visually-hidden"> (opens in a new tab)</span>
        </a>
      </div>
    </li>
  `;
});

// Open and close a paper's summary
function toggleSummary(button) {
  const summary = document.getElementById(button.getAttribute("aria-controls"));
  const isOpen = button.getAttribute("aria-expanded") === "true";

  summary.hidden = isOpen; // hide if open, show if closed
  button.setAttribute("aria-expanded", !isOpen);
  button.querySelector(".summary-label").textContent = isOpen
    ? "Read summary"
    : "Hide summary";
}

document.querySelectorAll(".paper").forEach((card) => {
  const button = card.querySelector(".summary-toggle");

  // Clicking anywhere on the card opens or closes the summary...
  card.addEventListener("click", (event) => {
    // ...except on the links (they do their own thing)
    if (event.target.closest("a")) return;

    // ...and not when the user is selecting text to copy it
    if (window.getSelection().toString() !== "") return;

    toggleSummary(button);
  });
});

// =========================================================
// Skills: moving rows + a simple list, from data.js
// =========================================================
const skillRows = document.querySelector("#skill-rows");
const skillSummary = document.querySelector("#skill-summary");

skills.forEach((group) => {
  // One copy of the words, with a dot between them
  let words = "";
  group.items.forEach((item) => {
    words += `<span class="marquee-word">${item}</span><span class="marquee-dot"></span>`;
  });

  // The row moves by exactly half its length and starts again.
  // That's why the words are repeated: the second half looks like the first.
  const half = words + words;

  skillRows.innerHTML += `
    <div class="skill-row">
      <div class="container">
        <p class="skill-label">${group.label}</p>
      </div>
      <div class="marquee marquee-${group.color}" aria-hidden="true">
        <div class="marquee-track marquee-${group.direction}">${half}${half}</div>
      </div>
    </div>
  `;

  // The simple list under the rows
  skillSummary.innerHTML += `
    <div>
      <dt>${group.label}</dt>
      <dd>${group.items.join(" · ")}</dd>
    </div>
  `;
});

// =========================================================
// Footer: always show the current year
// =========================================================
document.querySelector("#year").textContent = new Date().getFullYear();

// =========================================================
// Scroll animations: parts of the page fade in as they appear
// =========================================================
// (reduceMotion was created in the typing effect part above)
if (!reduceMotion) {
  const revealItems = document.querySelectorAll(
    ".section-title, .project, .about-intro, .timeline, .tech-group, .paper, .skill-row, .contact-card",
  );

  // Hide them first (CSS makes .reveal invisible and a little lower)
  revealItems.forEach((item) => item.classList.add("reveal"));

  // Watch when each one comes into the screen
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible"); // fade it in
          revealObserver.unobserve(entry.target); // only animate once
        }
      });
    },
    { threshold: 0.15 },
  ); // when 15% of it is visible

  revealItems.forEach((item) => revealObserver.observe(item));
}

// =========================================================
// Menu: underline the link of the section you are looking at
// =========================================================
const navLinks = document.querySelectorAll(".nav-list a");

function setActiveLink(sectionId) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === "#" + sectionId;
    link.classList.toggle("is-active", isActive);

    // Tell screen readers which link matches the current section
    if (isActive) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

// A section counts as "current" when it crosses the middle of the screen
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id); // the intro has no id, so no link is underlined there
      }
    });
  },
  { rootMargin: "-50% 0px -50% 0px" },
);

document.querySelectorAll("main section").forEach((section) => {
  sectionObserver.observe(section);
});
// =========================================================
// CV buttons: always download the PDF instead of opening it
// =========================================================
// Some browsers (like Safari) open PDFs even with the "download" attribute.
// So we fetch the file ourselves and save it with a temporary link.
document.querySelectorAll("a[download]").forEach((link) => {
  link.addEventListener("click", async (event) => {
    event.preventDefault(); // stop the normal "open the PDF"

    try {
      const response = await fetch(link.href);
      if (!response.ok) throw new Error("CV file not found");

      const pdf = await response.blob();

      // Label the data as a "general file" instead of a PDF,
      // so Safari saves it instead of showing it
      const file = new Blob([pdf], { type: "application/octet-stream" });
      const fileUrl = URL.createObjectURL(file);

      const tempLink = document.createElement("a");
      tempLink.href = fileUrl;
      tempLink.download = link.getAttribute("download");
      document.body.appendChild(tempLink);
      tempLink.click(); // starts the download
      tempLink.remove();

      // Free the memory a bit later (Safari needs a moment to start the download)
      setTimeout(() => URL.revokeObjectURL(fileUrl), 2000);
    } catch (error) {
      // If anything goes wrong (for example opening the page as a file),
      // fall back to opening the PDF in a new tab
      window.open(link.href, "_blank");
    }
  });
});

// =========================================================
// Video window: plays a project's video on top of the page
// =========================================================
const videoModal = document.querySelector("#video-modal");
const videoFrame = document.querySelector("#video-frame");

// Finds the video id in a YouTube link (returns null for other links)
function getYouTubeId(url) {
  const match = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  return match ? match[1] : null;
}

function openVideo(url, title) {
  // Name the window for screen readers, e.g. "Dance Authoring Tool video"
  videoModal.setAttribute("aria-label", title + " video");
  const youTubeId = getYouTubeId(url);

  if (youTubeId) {
    // YouTube video
    videoFrame.innerHTML = `
           <iframe src="https://www.youtube-nocookie.com/embed/${youTubeId}?autoplay=1&rel=0"
              title="${title} video"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen></iframe>`;
    // referrerpolicy: YouTube needs to know which website is playing the video, or it shows "Error 153"
  } else {
    // autofocus: keyboard users land on the video, so Space plays and pauses it
    videoFrame.innerHTML = `<video src="${url}" controls autoplay playsinline autofocus></video>`;
  }

  videoModal.showModal(); // opens the window, Escape closes it
  document.body.classList.add("no-scroll"); // stop the page behind from scrolling
}

// When the window closes: remove the video so it stops playing
videoModal.addEventListener("close", () => {
  videoFrame.innerHTML = "";
  document.body.classList.remove("no-scroll");
});

// Close button
document.querySelector("#video-close").addEventListener("click", () => {
  videoModal.close();
});

// Clicking the dark area around the video also closes it
videoModal.addEventListener("click", (event) => {
  if (event.target === videoModal) videoModal.close();
});

// The "Watch video" buttons
document.querySelectorAll(".js-open-video").forEach((button) => {
  button.addEventListener("click", () => {
    openVideo(button.dataset.video, button.dataset.title);
  });
});
