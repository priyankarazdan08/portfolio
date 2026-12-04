// ─────────────────────────────────────────────────────────────
//  Everything on the site lives in this file.
//  Edit the text here; drop photos in /public/photos and point to them.
//  Anything in [brackets] is a placeholder for you to fill in.
// ─────────────────────────────────────────────────────────────

export type ThemeName = "navycoral" | "teal" | "cobalt" | "sage" | "terracotta" | "berry" | "graphite" | "midnight";

export const site = {
  // Change this one word to re-color the whole site.
  theme: "navycoral" as ThemeName,

  name: "Priyanka Razdan",
  firstName: "Priyanka",
  url: "https://priyankarazdan.vercel.app", // update after you deploy
  description:
    "Priyanka Razdan is a computer science student at UIUC building AI features for digital health.",

  status: "Open to Summer 2027 SWE internships",
  intro: "CS student at UIUC building AI features for digital health at the Lifestyles Lab.",

  // The words that type and erase after “I'm …”
  typing: ["a software engineer", "a CS student", "a researcher", "a consultant", "a builder"],

  links: {
    email: "you@example.com", // [your email]
    linkedin: "https://www.linkedin.com/in/[your-handle]",
    github: "https://github.com/[your-handle]",
    resume: "/resume.pdf", // put your résumé at /public/resume.pdf
  },

  // Photo carousel next to the intro. Add files to /public/photos and set `src`.
  // Leave src empty to show a soft placeholder.
  slides: [
    { src: "", title: "Lifestyles Lab", caption: "[Working on Healthy Hearts with the research team.]" },
    { src: "", title: "Illinois Business Consulting", caption: "[Presenting our CultureX recommendations.]" },
    { src: "", title: "CS 124 Honors", caption: "[Demo day with the Typing Rush team.]" },
    { src: "", title: "Off the clock", caption: "[Something you love outside of class.]" },
  ],

  projects: [
    {
      slug: "healthy-hearts",
      title: "Healthy Hearts",
      kind: "Research · AI",
      summary:
        "An AI chatbot that helps people build heart-healthy habits, made with researchers at Ohio State.",
      cover: "", // e.g. "/photos/healthy-hearts.png"
      role: "[Your role]",
      team: "Lifestyles Lab · Ohio State",
      timeline: "[2026 – now]",
      tools: "[Stack]",
      sections: [
        { heading: "The problem", body: "[What problem does Healthy Hearts solve, and for whom?]" },
        { heading: "What I built", body: "[The AI features you worked on and how they work: inputs, outputs, decisions you made.]" },
        { heading: "Outcome", body: "[What happened and what you learned. I co-drafted the manuscript evaluating the chatbot.]" },
      ],
    },
    {
      slug: "typing-rush",
      title: "Typing Rush",
      kind: "App · CS 124 Honors",
      summary: "A typing game built over a semester by a five-person team. [Your role and stack.]",
      cover: "",
      role: "[Your role]",
      team: "Five-person team · CS 124 Honors",
      timeline: "[Fall 2026]",
      tools: "[Stack]",
      sections: [
        { heading: "The idea", body: "[What the game is and why your team built it.]" },
        { heading: "What I built", body: "[The parts you owned.]" },
        { heading: "What I learned", body: "[Working on a team, shipping on a deadline, the hardest bug.]" },
      ],
    },
    {
      slug: "culturex",
      title: "CultureX",
      kind: "Consulting · IBC",
      summary:
        "Research and content strategy for a startup helping first-generation families complete the FAFSA.",
      cover: "",
      role: "Consultant",
      team: "Illinois Business Consulting",
      timeline: "[Fall 2026]",
      tools: "Research · Strategy",
      sections: [
        { heading: "The client", body: "[Who CultureX is and what they asked for.]" },
        { heading: "What I did", body: "[Your workstreams: government research, the content strategy for healthcare and government, etc.]" },
        { heading: "Recommendations", body: "[What your team recommended and why.]" },
      ],
    },
  ],

  path: [
    { when: "[Fall 2026]", role: "Started CS at UIUC", org: "B.S. Computer Science · expected 2029" },
    { when: "[2026 – now]", role: "Student Researcher", org: "Lifestyles Lab, with Ohio State" },
    { when: "[2026 – now]", role: "Consultant", org: "Illinois Business Consulting" },
    { when: "[2026 – now]", role: "Corporate Committee", org: "ACM@UIUC" },
  ],
};

export type Project = (typeof site.projects)[number];
