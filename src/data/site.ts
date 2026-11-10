import type { SocialProfile } from "@/types/portfolio";

export const site = {
  name: "Ramses Sanchez",
  title: "Full Stack Software Engineer",
  description:
    "Ramses Sanchez — Full Stack Software Engineer. Building useful, polished software experiences.",
  url: "https://ramsescode.dev",
  resume: {
    path: "/documents/Ramses_Sanchez_Resume.pdf",
    available: true,
  },
};

export const socialProfiles: readonly SocialProfile[] = [
  { id: "github", label: "GitHub", url: "https://github.com/RamsesCode" },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/ramses-sanchez-codes/",
  },
];

export const navigation = [
  { href: "#about", label: "about()" },
  { href: "#projects", label: "projects()" },
  { href: "#experience", label: "experience()" },
  { href: "#resume", label: "resume()" },
  { href: "#contact", label: "contact()" },
] as const;
