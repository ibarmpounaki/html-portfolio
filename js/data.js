const projects = [
  {
    type: "Web App",
    title: "Mood Tracker",
    tech: "EJS, HTML, CSS, Node.js",
    description:
      "[Two sentences: what the app does, who it is for and your role in it.]",
    image: "assets/images/mood-tracker.png",
    imageAlt: "Mood Tracker on a laptop, tablet and phone",
    linkText: "Check it out",
    linkUrl: "https://mood-tracker-p7x7.onrender.com/login",
    isVideo: false,
  },
  {
    type: "Standalone App",
    title: "Dance Authoring Tool",
    tech: "EJS, HTML, CSS, Node.js",
    description:
      "[Two sentences: what the tool does, who it is for and your role in it.]",
    image: "assets/images/dance-authoring-tool.png",
    imageAlt: "Dance Authoring Tool on a big screen and a tablet",
    linkText: "Watch video",
    linkUrl: "assets/videos/danceAuthoringTool.mp4",
    isVideo: true,
  },
  {
    type: "Standalone App",
    title: "The Dances of Anogeia",
    tech: "EJS, HTML, CSS, Node.js",
    description:
      "[Two sentences: what the app does, who it is for and your role in it.]",
    image: "assets/images/dance-learning.png",
    imageAlt: "Dance Learning on two screens and a tablet",
    linkText: "Watch video",
    linkUrl: "assets/videos/theDancesOfAnogeia.mp4",
    isVideo: true,
  },
];

const aboutText =
  "[Three or four sentences about you: who you are, how you got into design and code, " +
  "what you enjoy building and what you are looking for next.]";

// Career timeline: oldest first. Exactly 3 stations fit the curvy line.
const timeline = [
  {
    years: "2019 – 2021",
    role: "Software Developer",
    place: "Foundation of Research and Development",
    description:
      "[Short line about what you did and the impact you had in this role.]",
  },
  {
    years: "2019 – 2021",
    role: "Software Developer",
    place: "Foundation of Research and Development",
    description:
      "[Short line about what you did and the impact you had in this role.]",
  },
  {
    years: "2021 – Present",
    role: "Freelancing",
    place: "Software & UI/UX design",
    description: "[Short line about what you do now.]",
  },
];

// Tech stack: icons come from Devicon
// If an icon can't load, the first letter of the name shows instead.
const iconUrl = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`;

const techStack = [
  {
    group: "Languages",
    items: [
      {
        name: "JavaScript",
        note: "Interactive web pages and logic",
        icon: iconUrl("javascript"),
      },
      {
        name: "HTML",
        note: "Accessible page structure",
        icon: iconUrl("html5"),
      },
      {
        name: "CSS",
        note: "Responsive layouts and animation",
        icon: iconUrl("css3"),
      },
      {
        name: "C#",
        note: "Unity games and interactive apps",
        icon: iconUrl("csharp"),
      },
    ],
  },
  {
    group: "Frameworks & Libraries",
    items: [
      {
        name: "Angular",
        note: "Component-based web apps",
        icon: iconUrl("angular"),
      },
      {
        name: "Node.js",
        note: "Servers and REST APIs",
        icon: iconUrl("nodejs"),
      },
      {
        name: "Bootstrap",
        note: "Fast responsive layouts",
        icon: iconUrl("bootstrap"),
      },
      {
        name: "EJS",
        note: "Server-rendered pages",
        icon: "https://cdn.simpleicons.org/ejs/B4CA65",
      },
      {
        name: "Unity",
        note: "3D and interactive experiences",
        icon: iconUrl("unity"),
      },
    ],
  },
  {
    group: "Tools",
    items: [
      {
        name: "Git",
        note: "Version control and teamwork",
        icon: iconUrl("git"),
      },
      {
        name: "Figma",
        note: "UI design and prototypes",
        icon: iconUrl("figma"),
      },
    ],
  },
];

// Publications: newest first. Your name is made bold automatically.
const myName = "I. Barpounaki";

const publications = [
  {
    year: "2022",
    title: "[Paper title]",
    venue: "[Conference name], [City]",
    authors: "I. Barmpounaki, [Co-author], [Co-author]",
    summary:
      "[A short summary in plain words: the problem, what you built or studied, and what you found.]",
    paperUrl: "#",
    doiUrl: "#",
    project: "Dance Authoring Tool", // "" if the paper is not linked to a project
  },
  {
    year: "2022",
    title: "[Paper title]",
    venue: "[Conference name], [City]",
    authors: "I. Barmpounaki, [Co-author], [Co-author]",
    summary:
      "[A short summary in plain words: the problem, what you built or studied, and what you found.]",
    paperUrl: "#",
    doiUrl: "#",
    project: "Dance Learning",
  },
];

// Skills: each group becomes one moving row.
// direction: "left" or "right". color: "dark" or "accent".
const skills = [
  {
    label: "Soft skills",
    direction: "left",
    color: "dark",
    items: [
      "Problem solving",
      "Communication",
      "Teamwork",
      "Attention to detail",
      "Adaptability",
    ],
  },
  {
    label: "Design & UX",
    direction: "right",
    color: "accent",
    items: [
      "Accessibility",
      "Wireframing & prototyping",
      "User flows",
      "Responsive design",
      "Design to code",
    ],
  },
];
