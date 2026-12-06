// ─────────────────────────────────────────────────────────────
//  Everything on the site lives in this file.
//  Edit the text here; drop images in /public/photos and point to them.
//  Anything in [brackets] is a placeholder for you to fill in.
// ─────────────────────────────────────────────────────────────

export type ThemeName = "navycoral" | "teal" | "cobalt" | "sage" | "terracotta" | "berry" | "graphite" | "midnight";

export type Slide = {
  /** Big headline on a highlight card, e.g. "91.9%". */
  stat: string;
  title: string;
  caption: string;
  /** Optional photo. When set, the photo shows instead of the highlight card. */
  src?: string;
};

export const site = {
  // Change this one word to re-color the whole site.
  theme: "navycoral" as ThemeName,

  name: "Priyanka Razdan",
  firstName: "Priyanka",
  url: "http://localhost:3000", // used for local previews; Vercel fills in the real address automatically
  description:
    "Priyanka Razdan is a computer science student at UIUC building AI features for digital health.",

  status: "Open to Summer 2027 SWE internships",
  intro:
    "I’m a Computer Science student at the University of Illinois Urbana-Champaign interested in HCI, AI/ML, computer vision, and full-stack product development. I’m especially interested in how technologies like LLMs, AR, and intelligent interfaces can be used to create better experiences in education and healthcare. Feel free to reach me at priyankarazdan@icloud.com.",

  // The words that type and erase after “I'm …”
  typing: ["a software engineer", "an AI researcher", "a consultant", "a CS student at UIUC", "a builder"],

  links: {
    email: "priyankarazdan@icloud.com",
    linkedin: "https://www.linkedin.com/in/priyanka-razdan08/",
    github: "https://github.com/priyankarazdan08",
    resume: "", // add a copy WITHOUT your phone number at /public/resume.pdf, then set this to "/resume.pdf"
  },

  // The rotating cards next to the intro. Add `src: "/photos/…"` to any card to show a photo instead.
  slides: [
    { stat: "Co-author", title: "Lifestyles Lab · Ohio State", caption: "Systems paper evaluating an AI health-coaching chatbot for cancer survivors (in review)." },
    { stat: "3.5 yrs", title: "Mathnasium", caption: "Lead Instructor guiding instructors and K–12 students." },
    { stat: "B2B", title: "Illinois Business Consulting", caption: "Go-to-market strategy for a bilingual language services firm." },
  ] as Slide[],

  projects: [
    {
      slug: "healthy-hearts",
      meta: "AI/ML Research Assistant · June 2026 – now",
      bullets: ["Contributing to AI-powered features for a digital health app designed to improve cardiovascular outcomes for cancer survivors.", "Collaborating with a computer science professor and oncology researchers at the Ohio State University Comprehensive Cancer Center to enhance intelligent health-monitoring tools.", "Helping implement AI-driven functionality and data processing for cardiovascular health tracking and personalized recommendations.", "Ran large-scale testing of the AI chatbot, finding edge cases and documenting issues to improve accuracy, reliability and user experience."],
      title: "Healthy Hearts",
      kind: "Research · AI",
      summary:
        "AI-powered features, including a health-coaching chatbot, for a digital health app designed for cancer survivors.",
      cover: "https://commons.wikimedia.org/wiki/Special:FilePath/The_James_Cancer_Hospital.JPG?width=1280",
      credit: "Photo: Nihaochan, Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:The_James_Cancer_Hospital.JPG",
      role: "Student Researcher",
      team: "Lifestyles Lab · OSU Comprehensive Cancer Center",
      timeline: "June 2026 – now",
      tools: "[Stack]",
      sections: [
        { heading: "The problem", body: "Cancer survivors benefit from steady, personal support for healthy habits between appointments. [Add a sentence on who uses the app and why.]" },
        { heading: "What I built", body: "I develop and test AI-powered features for the app, working under Dr. Roberto Benzo and Dr. Sachin Kumar at The Ohio State University Comprehensive Cancer Center. [Add the specific features you own.]" },
        { heading: "Outcome", body: "I'm a co-author on a systems paper evaluating the app's AI health-coaching chatbot, currently in review." },
      ],
    },
    {
      slug: "illinois-business-consulting",
      meta: "Consultant · Sep 2026 – now",
      bullets: ["Advising a bilingual English–Spanish language services firm on go-to-market strategy, evaluating three candidate market sectors against market need, purchasing potential and access to decision-makers.", "Conducting competitor benchmarking and client interviews to develop customer segmentation, B2B positioning and messaging, and outreach collateral."],
      title: "Consulting",
      kind: "Strategy · IBC",
      summary:
        "Go-to-market strategy for a bilingual English–Spanish language services firm, through Illinois Business Consulting.",
      cover: "/photos/ibc-team.jpg",
      credit: "",
      creditUrl: "",
      role: "Consultant",
      team: "Illinois Business Consulting",
      timeline: "Sep 2026 – now",
      tools: "Market research · Client interviews · Positioning",
      sections: [
        { heading: "The client", body: "A bilingual English–Spanish language services firm looking for the right markets and message to grow." },
        { heading: "What I did", body: "I evaluated market sectors against market need, purchasing potential and access to decision-makers. I also ran competitor benchmarking and client interviews to shape customer segmentation, B2B positioning and messaging, and outreach collateral." },
        { heading: "What I learned", body: "[A takeaway: working with a real client, turning interviews into strategy, or presenting recommendations.]" },
      ],
    },
    {
      slug: "mathnasium",
      meta: "Lead Instructor · Feb 2023 – Aug 2026",
      bullets: ["Supported and guided instructors while teaching K–12 students through personalized math instruction.", "Acted as a key communicator between guardians, students and the center to foster student growth and engagement.", "Developed strong leadership, communication and interpersonal skills through fast-paced educational and customer-facing work."],
      title: "Mathnasium",
      kind: "Teaching · Leadership",
      summary:
        "Three and a half years as a Lead Instructor, guiding instructors and K–12 students and keeping families in the loop.",
      cover: "/photos/math-night.jpg",
      credit: "",
      creditUrl: "",
      role: "Lead Instructor",
      team: "Mathnasium · Schaumburg, IL",
      timeline: "Feb 2023 – Aug 2026",
      tools: "Workshops · Lectures · Mentoring",
      sections: [
        { heading: "The role", body: "I supported and guided instructors in teaching K–12 students through workshops, lectures and worked examples." },
        { heading: "What I did", body: "I was a key communicator between guardians, students and the center, keeping everyone aligned on each student's growth and engagement." },
        { heading: "What I learned", body: "Leadership, communication and patience, from years of customer-facing work. [Add a moment or student you're proud of.]" },
      ],
    },
  ],

  // Side projects, shown as big outlined numbers. status: "live" or "progress".
  builds: [
    {
      title: "MakerLens",
      status: "progress",
      summary: "An iOS app that teaches Arduino with AI-powered lessons and spots circuit parts in real time through the camera.",
      tags: ["SwiftUI", "Core ML", "YOLOv8", "Firebase"],
      links: [{ label: "GitHub", url: "https://github.com/priyankarazdan08/makerLensMobile" }],
    },
    {
      title: "RecallRush",
      status: "live",
      summary: "An active-recall study game: AI turns your notes into a skill tree and typing drills, then adapts each round to your weak spots. I built the game engine on a team of six.",
      tags: ["Next.js", "TypeScript", "Supabase", "OpenRouter"],
      links: [
        { label: "Try it live", url: "https://recallrush-gamma.vercel.app/welcome" },
        { label: "GitHub", url: "https://github.com/priyankarazdan08/RecallRush" },
      ],
    },
    {
      title: "GALS Engine",
      status: "progress",
      summary: "An asynchronous CPU paired with a spiking neural network for real-time hazard detection on an FPGA. Team project, MIT Beaver Works.",
      tags: ["Verilog", "Python", "FPGA"],
      links: [{ label: "GitHub", url: "https://github.com/blueLiner33/ASYNC_CPU" }],
    },
  ],

  // The timeline (not shown right now), grouped by the year each role started.
  path: [
    { year: "2023", when: "Feb 2023 – Aug 2026", role: "Lead Instructor", org: "Mathnasium" },
    { year: "2025", when: "Jul – Aug 2025", role: "Student Researcher", org: "MIT Beaver Works" },
    { year: "2025", when: "Nov 2025 – Jan 2026", role: "Rising Scholar", org: "Mantis AI · MIT CSAIL" },
    { year: "2026", when: "June 2026 – now", role: "AI/ML Research Assistant", org: "The Ohio State University" },
    { year: "2026", when: "Sep 2026 – now", role: "Consultant", org: "Illinois Business Consulting" },
  ],
};

export type Project = (typeof site.projects)[number];
