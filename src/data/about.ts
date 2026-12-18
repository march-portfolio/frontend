export interface QuickFact {
  label: string;
  value: string;
}

export interface WorkPrinciple {
  title: string;
  detail: string;
}

export interface PersonalCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
}

export interface SocialChannel {
  key: string;
  className: string;
  label: string;
  href: string;
  icon: string;
  external?: boolean;
}

/**
 * Public-safe personal profile for /pages/about and shared social links.
 * Edit this file anytime to update personal info for friends and potential peers.
 */
export const aboutProfile = {
  publicName: "March (MarchTanu)",
  fullName: "Tanuphat Sojindamanee",
  roleLine: "Software developer, ICT student at Mahidol University, and actor",
  intro:
    "Hi, I'm March. Most days I'm building web applications, tinkering with local-first AI tools, attending classes at Mahidol ICT, or working on acting and stage hosting projects.",
  peerNote:
    "I put this page together so friends, classmates, collaborators, and future teammates can get a real sense of who I am beyond a list of tech stacks.",
  chips: [
    "Based in Thailand",
    "Mahidol University · ICT",
    "Thai & English",
    "Coding since Grade 11",
  ],
};

export const quickFacts: QuickFact[] = [
  { label: "Public name", value: "March (MarchTanu)" },
  { label: "Full name", value: "Tanuphat Sojindamanee" },
  { label: "Education", value: "First-year ICT student, Mahidol University" },
  { label: "Experience", value: "3+ years building web & software projects" },
  { label: "Languages", value: "Thai (native) & English" },
  { label: "Work & creative", value: "Web engineering, AI tools, acting & MC hosting" },
];

export const howIWork: WorkPrinciple[] = [
  {
    title: "Direct & evidence-first",
    detail:
      "I prefer clear, logical conversations and concrete tradeoffs over hype or vague plans.",
  },
  {
    title: "Learn by shipping",
    detail:
      "I pick up new tools fastest by building real projects—from bilingual client portals to voice-driven desktop utilities.",
  },
  {
    title: "Engineering meets visual craft",
    detail:
      "I care about both clean systems under the hood and interfaces that feel calm, readable, and intentional.",
  },
];

export const beyondTheScreen: PersonalCard[] = [
  {
    id: "craft",
    eyebrow: "Craft & curiosity",
    title: "Product design, filmmaking & audio",
    description:
      "Outside client code, I spend time studying UX/UI craft, graphic design, filmmaking, and vocal-pitch tools—which led to experiments like OpenMeitu and my browser singing-practice prototype.",
    tags: ["UX/UI Design", "Filmmaking", "Graphic Design", "Local AI", "Audio Tools"],
  },
  {
    id: "health",
    eyebrow: "Lifestyle",
    title: "Strength training & nutrition science",
    description:
      "Health, sleep, and consistent training matter a lot to me. Digging into practical nutrition science is also what sparked Kindee, my early-stage health education concept.",
    tags: ["Strength Training", "Nutrition", "Longevity", "Kindee Concept"],
  },
  {
    id: "favorites",
    eyebrow: "Favorites",
    title: "Stories & media I love",
    description:
      "Always happy to geek out over sharp writing, bold visual style, and character-driven storytelling.",
    tags: [
      "JoJo's Bizarre Adventure",
      "Persona 5",
      "Breaking Bad",
      "12 Angry Men",
    ],
  },
  {
    id: "now",
    eyebrow: "Right now",
    title: "What's on my desk",
    description:
      "Shipping web projects for TTTuniverse, mayclinic, and AXEAN Festival (Fungjai), building AUHIP as a local desktop assistant, keeping up with first-year ICT coursework, and staying active in acting.",
    tags: ["TTTuniverse", "mayclinic", "AXEAN Web", "AUHIP", "Mahidol ICT"],
  },
];

export const talkToMeAbout: string[] = [
  "Building web apps, design systems, or bilingual Thai/English interfaces",
  "Local-first AI assistants, MCP tools, and practical automation",
  "Filmmaking, acting, stage hosting, or creative-tech collaborations",
  "Training routines, nutrition nerdery, or debating the best Persona 5 palace",
];

export const socialChannels: SocialChannel[] = [
  {
    key: "linkedin",
    className: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tanupatsoj/",
    icon: "bi-linkedin",
    external: true,
  },
  {
    key: "gitlab",
    className: "gitlab",
    label: "GitLab",
    href: "https://gitlab.com/marchtanu",
    icon: "bi-gitlab",
    external: true,
  },
  {
    key: "github",
    className: "github",
    label: "GitHub",
    href: "https://github.com/marchtanu",
    icon: "bi-github",
    external: true,
  },
  {
    key: "line",
    className: "line",
    label: "LINE",
    href: "https://line.me/ti/p/RnNtEUmp5j",
    icon: "bi-line",
    external: true,
  },
  {
    key: "discord",
    className: "discord",
    label: "Discord",
    href: "https://discordapp.com/users/1312469948391493704",
    icon: "bi-discord",
    external: true,
  },
  {
    key: "instagram",
    className: "ig",
    label: "Instagram",
    href: "https://www.instagram.com/marchtanu",
    icon: "bi-instagram",
    external: true,
  },
  {
    key: "email",
    className: "email",
    label: "Email",
    href: "mailto:march.creative27@gmail.com",
    icon: "bi-envelope-fill",
    external: false,
  },
];
