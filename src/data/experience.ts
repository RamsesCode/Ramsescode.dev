import type { Experience } from "@/types/portfolio";

export const experience: readonly Experience[] = [
  {
    id: "wesuap",
    company: "WeSuap",
    role: "Software Engineer Intern",
    startDate: "2026-02",
    endDate: "2026-06",
    description:
      "Built React product features and internal tools for a creator and business platform, supporting its marketplace and operations.",
    technologies: [
      "React.js",
      "JavaScript",
      "APIs",
      "Real-Time Features",
      "Analytics",
      "AI-Assisted Development",
    ],
    highlights: [
      "Built and improved frontend product experiences with React.js.",
      "Developed dynamic pricing, administrative tools, dashboards, profile and navigation improvements, and platform workflows.",
    ],
    emphasis: "featured",
    impact: {
      value: "143%",
      label: "increase in bookings",
      context: "Engineering and product improvements contributed to this growth.",
    },
    status: "published",
  },
  {
    id: "mixed-reality-cane",
    company: "Mixed Reality Cane",
    role: "Software Engineer Intern",
    startDate: "2025-01",
    endDate: "2025-06",
    description:
      "Worked on accessibility-focused software to improve how people use a mixed-reality cane application.",
    technologies: ["JavaScript", "APIs", "Google Translate API", "Accessibility"],
    highlights: [
      "Integrated the Google Translate API, expanding language support from 1 to 7 languages.",
      "Improved user-facing functionality with accessibility and usability in mind.",
    ],
    impact: {
      value: "1 → 8",
      label: "languages supported",
      context: "Expanded from a single-language experience.",
      countFrom: 1,
      countDuration: 3.6,
      languages: [
        "English",
        "Spanish",
        "Chinese",
        "Russian",
        "French",
        "Ukrainian",
        "Turkish",
        "Punjabi",
      ],
    },
    status: "published",
  },
  {
    id: "supermarketing",
    company: "Supermarketing LLC",
    role: "IT Support Engineer",
    startDate: "2022-11",
    endDate: "2025-03",
    description:
      "Provided technical support across hardware, software, networking, and end-user systems.",
    technologies: ["Hardware", "Software", "Networking", "Remote Access"],
    highlights: [
      "Diagnosed and resolved hardware and software issues.",
      "Supported secure remote access and day-to-day technical operations.",
      "Helped users understand and effectively use technical systems.",
    ],
    emphasis: "compact",
    status: "published",
  },
];
