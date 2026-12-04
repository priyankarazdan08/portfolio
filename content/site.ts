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
    "Priyanka Razdan is a computer science student at UIUC building AI, computer vision and digital health software.",

  status: "Open to Summer 2027 SWE internships",
  intro: "CS student at UIUC building AI features for digital health, computer vision apps and research tools.",

  // The words that type and erase after “I'm …”
  typing: ["a software engineer", "an AI researcher", "an iOS developer", "a CS student at UIUC", "a builder"],

  links: {
    email: "priyankarazdan@icloud.com",
    linkedin: "https://www.linkedin.com/in/priyanka-razdan08/",
    github: "https://github.com/priyankarazdan08",
    resume: "", // add a copy WITHOUT your phone number at /public/resume.pdf, then set this to "/resume.pdf"
  },

  // The rotating cards next to the intro. Add `src: "/photos/…"` to any card to show a photo instead.
  slides: [
    { stat: "91.9%", title: "MakerLens", caption: "mAP on my YOLOv8s model, spotting Arduino parts in real time at 30 FPS on iPhone." },
    { stat: "Co-author", title: "Lifestyles Lab · Ohio State", caption: "Systems paper evaluating an AI health-coaching chatbot for cancer survivors (in review)." },
    { stat: "MIT CSAIL", title: "Mantis AI Rising Scholars", caption: "Built React and Next.js interfaces for exploring AI-generated scientific connections." },
    { stat: "<100 ns", title: "MIT Beaver Works", caption: "Latency of the FPGA hazard-detection engine I built with a spiking neural network." },
  ] as Slide[],

  projects: [
    {
      slug: "healthy-hearts",
      title: "Healthy Hearts",
      kind: "Research · AI",
      summary:
        "AI-powered features, including a health-coaching chatbot, for a digital health app designed for cancer survivors.",
      cover: "", // e.g. "/photos/healthy-hearts.png"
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
      slug: "makerlens",
      title: "MakerLens",
      kind: "iOS · Computer vision",
      summary:
        "An iOS app that teaches Arduino through AI-powered lessons and real-time circuit analysis with the camera.",
      cover: "",
      role: "Solo developer",
      team: "Independent project",
      timeline: "Feb – Dec 2025",
      tools: "SwiftUI · Firebase · YOLOv8 · Core ML",
      sections: [
        { heading: "The idea", body: "Learning electronics is easier when the app can see your circuit. MakerLens points the iPhone camera at an Arduino build and teaches through interactive, AI-powered lessons." },
        { heading: "What I built", body: "I trained a custom YOLOv8s model on 2,121+ labeled images, reaching 91.9% mAP for real-time Arduino component detection at 30 FPS on the iPhone Neural Engine. The backend is a Firestore design with normalized data models, atomic batch writes, caching and progress tracking across 25+ lessons." },
        { heading: "What I learned", body: "[The hardest part: collecting and labeling data, getting the model fast enough on-device, or designing the lessons.]" },
      ],
    },
    {
      slug: "gals-decision-engine",
      title: "GALS Engine",
      kind: "Hardware · Neural nets",
      summary:
        "A GALS CPU integrated with a spiking neural network for real-time hazard detection on an FPGA.",
      cover: "",
      role: "Capstone team member",
      team: "MIT Beaver Works Summer Institute",
      timeline: "July – Aug 2025",
      tools: "Verilog · Python · FPGA · KITTI",
      sections: [
        { heading: "The goal", body: "Detect road hazards in real time on low-power hardware by pairing a globally asynchronous, locally synchronous (GALS) CPU with a spiking neural network." },
        { heading: "What I built", body: "Asynchronous processing modules in Verilog that reached sub-100 ns latency and 40% lower power through event-driven computation. I also trained and deployed an SNN on the KITTI autonomous-driving dataset in Python, using spike-timing-dependent plasticity for temporal pattern recognition." },
        { heading: "What I learned", body: "[What surprised you about designing hardware and neural networks together.]" },
      ],
    },
    {
      slug: "mantis-ai",
      title: "Mantis AI",
      kind: "Research · Web",
      summary:
        "Responsive research interfaces for visualizing and exploring AI-generated scientific connections.",
      cover: "",
      role: "Rising Scholars intern",
      team: "Dr. Manolis Kellis's group, MIT CSAIL",
      timeline: "Nov 2025 – Jan 2026",
      tools: "React · Next.js · Zustand · Python",
      sections: [
        { heading: "The research", body: "Mantis studies AI systems for cross-domain knowledge discovery: finding connections between ideas across scientific fields." },
        { heading: "What I built", body: "Responsive interfaces in React, Next.js, Zustand and Python that let researchers visualize and explore the AI-generated connections." },
        { heading: "What I learned", body: "[A takeaway about building tools for researchers.]" },
      ],
    },
  ],

  path: [
    { when: "2023 – 2026", role: "Lead Instructor", org: "Mathnasium · led K–12 instruction" },
    { when: "Summer 2025", role: "Capstone, MIT BWSI", org: "GALS CPU + spiking neural net on FPGA" },
    { when: "Nov 2025 – Jan 2026", role: "Rising Scholar", org: "Mantis AI · MIT CSAIL" },
    { when: "June 2026 – now", role: "Student Researcher", org: "Lifestyles Lab · Ohio State" },
    { when: "Sep 2026 – now", role: "Consultant", org: "Illinois Business Consulting" },
  ],
};

export type Project = (typeof site.projects)[number];
