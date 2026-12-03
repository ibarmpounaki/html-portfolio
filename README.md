# Ioanna Barmpounaki · Portfolio

My personal portfolio website, designed in Figma and built with plain **HTML, CSS and JavaScript**. No frameworks, no build step.

🔗 **Live site:** [ibarmpounaki.github.io/portfolio](https://ibarmpounaki.github.io/portfolio)

![Screenshot of the portfolio homepage](assets/images/screenshot.png)

## ✨ Features

- **Typing animation** in the intro, readable by screen readers
- **Selected projects** with in-page video playback (YouTube embed in a `<dialog>`)
- **Curved timeline** drawn in SVG, with a vertical layout on phones
- **Publications** with expandable summaries
- **Skills marquee** that loops seamlessly
- **Scroll animations** and a menu that highlights the current section
- **One-click CV download**

## Accessibility & responsiveness

- Semantic HTML, skip link and visible keyboard focus
- ARIA attributes on the menu, summaries and video window
- Respects `prefers-reduced-motion` (animations turn off)
- Mobile-first layout with CSS Grid, Flexbox and `clamp()`
- Tap targets of at least 44px

## Built with

- **HTML5** – page structure
- **CSS3** – custom properties (design tokens), Grid, Flexbox, media queries
- **JavaScript (ES6+)** – renders content from data, IntersectionObserver for scroll effects
- **Figma** – design and mockups
- **GitHub Pages** – hosting

## Project structure

```
portfolio/
├── index.html        # Page structure
├── css/
│   └── styles.css    # All styles
├── js/
│   ├── data.js       # Content: projects, timeline, skills, publications
│   └── main.js       # Rendering and interactions
└── assets/
    ├── images/       # Project images
    └── cv/           # CV (PDF)
```

All content lives in `js/data.js`, so updating the site means editing one file, not the HTML.

## Contact

- **Email:** ibarmpounaki@gmail.com
- **LinkedIn:** [linkedin.com/in/ibarmpounaki](https://linkedin.com/in/ibarmpounaki)

---

Designed by Ioanna Barmpounaki.
