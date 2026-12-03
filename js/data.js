const projects = [
  {
    type: "Standalone App",
    title: "The Dances of Anogeia",
    tech: "C#, Unity, MQTT, MinIO",
    description:
      "A gamified museum installation that teaches traditional dances with real-time feedback, used by 10,000+ visitors. I designed and built its bilingual, accessible interface in Unity.",
    image: "assets/images/dance-learning.png",
    imageAlt: "Dance Learning on two screens and a tablet",
    linkText: "Watch video",
    linkUrl: "https://youtu.be/pI_zq-Y8088",
    isVideo: true,
  },
  {
    type: "Web App",
    title: "Mood Tracker",
    tech: "JavaScript, Node.js, Express, PostgreSQL, EJS, HTML, CSS",
    description:
      "A personal web app for logging your mood three times a day, with colors, notes and habit tags, to see how your habits affect how you feel. I'm designing and building it end to end.",
    image: "assets/images/mood-tracker.png",
    imageAlt: "Mood Tracker on a laptop, tablet and phone",
    linkText: "Check it out",
    linkUrl: "https://mood-tracker-p7x7.onrender.com/login",
    isVideo: false,
  },
  {
    type: "Standalone App",
    title: "MotionC-Capture Authoring Tool",
    tech: "C#, Unity, Neo4j",
    description:
      "A reusable tool for researchers to edit motion-capture dance recordings on a keyframe timeline. I built it in Unity and C# and designed its Neo4j data model with 15 annotation types.",
    image: "assets/images/dance-authoring-tool.png",
    imageAlt: "Dance Authoring Tool on a big screen and a tablet",
    linkText: "Watch video",
    linkUrl: "https://youtu.be/EuGHIRi72p8",
    isVideo: true,
  },
];

const aboutText =
  "It started with fixing my family's Wi-Fi. It turned into a love for building things people actually enjoy using. I studied Computer Science at the University of Crete, fell for Human-Computer Interaction, and went on to build Angular apps at FORTH and a museum installation that taught traditional Cretan dances to 5,000+ visitors. Now I'm looking for a team where I can build products people rely on every day.";

// Career timeline: oldest first. Exactly 3 stations fit the curvy line.
const timeline = [
  {
    years: "2019 – 2021",
    role: "Software Developer (Scholarship)",
    place: "HCI Lab, Institute of Computer Science, FORTH",
    description:
      "Where it all started: building Angular features for 3D/VR museum exhibitions.",
  },
  {
    years: "2022 – 2024",
    role: "Research & Teaching Assistant",
    place: "HCI Lab, Institute of Computer Science, FORTH",
    description:
      "Turned dance into data, and taught 200+ students along the way.",
  },
  {
    years: "2024 – 2026",
    role: "Software Engineer (Frontend & UI/UX)",
    place: "HCI Lab, Institute of Computer Science, FORTH",
    description: "Got 10,000+ people dancing, with a screen and some code.",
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
    year: "2025",
    title:
      "CretaDance: A methodology for preserving Cretan folk dances through digitization and semantic annotation",
    venue:
      "PETRA '25, 18th ACM International Conference on PErvasive Technologies Related to Assistive Environments, Corfu, Greece",
    authors:
      "I. Barmpounaki, E. Zidianakis, E. Kontaki, M. Chnaraki, A. Xhako, C. Stephanidis",
    summary:
      "Dance is an art form. It is not only a cultural heritage, but also a medium for cultural dissemination. Dance plays a crucial role in shaping and expressing cultural identity. It serves as a powerful medium for communities to share their beliefs, values, and traditions through movement and rhythm. In accordance with UNESCO, cultural heritage encompasses not only physical monuments but also living traditions. As American dancer, director, choreographer, and activist Alvin Ailey noted, “Dance is for everybody. I believe that dance came from the people and that it should always be delivered back to the people”. This statement highlights the significance of dance and emphasizes the need of safeguarding it across generations. However, as years go by, the preservation of folk dances faces important challenges, as some of their elements fade away. This paper introduces CretaDance: A methodology for preserving Cretan folk dances through digitization and semantic annotation. It primarily features a dance authoring tool designed to facilitate the analysis and documentation of various dance forms, with a specific focus on Cretan folk dances. The process involves the use of motion capture technology, by utilizing a specialized suit and gloves to record the dancer's movements. A customized dance ontology serves as a structured reference framework, enabling dance professionals and ethnomusicologists to semantically annotate both the overall dance and its individual steps. Users are capable of modifying the position and rotation of animated joints to fix misalignments caused by motion capture noise, ensuring smooth animated transitions. Annotations, videos and animations are stored, facilitating the transmission and safeguarding folk dances, and thus the preservation of cultural heritage. By combining textual descriptions and visual representations of traditional dances, the tool makes them available to be studied, learned and passed down to future generations.",
    paperUrl: "https://dl.acm.org/doi/10.1145/3733155.3733219",
    doiUrl: "https://doi.org/10.1145/3733155.3733219",
    project: "Dance Authoring Tool", // "" if the paper is not linked to a project
  },
  {
    year: "2022",
    title: "Web-Based Authoring Tool for Virtual Exhibitions",
    venue:
      "HCI International 2022, Late Breaking Posters (CCIS vol. 1654), Virtual",
    authors:
      "E. Zidianakis, N. Partarakis, E. Kontaki, S. Kopidaki, A. Xhako, Z. Pervolarakis, A. Agapakis, M. Foukarakis, S. Ntoa, I. Barbounaki, E. Ntafotis, A. Ntagianta, C. Stephanidis",
    summary:
      "This work presents a web-based authoring tool that enables museum curators and individuals to make digital collections of exhibits accessible and explorable via the Web. It allows users to create interactive and immersive virtual 3D/VR exhibitions using a unified collaborative authoring environment based on a Human-Centered Design approach with the active participation of museum curators and end-users. Main contributions are pertinent to the fields of (a) user-designed dynamic virtual exhibitions, (b) exhibition tours, (c) visualization in web-based 3D/VR technologies, and (d) immersive navigation and interaction.",
    paperUrl: "https://link.springer.com/chapter/10.1007/978-3-031-19679-9_48",
    doiUrl: "https://doi.org/10.1007/978-3-031-19679-9_48",
    project: "",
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
