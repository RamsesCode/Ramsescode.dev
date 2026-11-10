import type { Project } from "@/types/portfolio";

// Speakeasy's live demo returned 404, so it links to source only until a working deployment exists.
export const projects: readonly Project[] = [
  {
    id: "local-beats",
    title: "Local Beats",
    category: "Music & discovery",
    description:
      "A location-based music app for discovering what people nearby are listening to, with a live map and Spotify integration.",
    role: "Software engineer and frontend lead",
    technologies: ["React", "React Router", "Auth0", "Spotify API"],
    githubUrl: "https://github.com/Local-Beats/LocalBeats-Frontend",
    liveUrl: "https://local-beats-frontend.vercel.app",
    snippet: {
      file: "src/components/NowPlaying.jsx",
      language: "jsx",
      code: `useEffect(() => {
  // ...
  fetchTrackFromBackend();
  const interval = setInterval(fetchTrackFromBackend, 10000); // Refresh every 10s

  return () => clearInterval(interval);
}, [user]);`,
    },
    featured: true,
    status: "published",
    visual: "music",
  },
  {
    id: "safe-circle",
    title: "Safe Circle",
    category: "Personal safety",
    description:
      "A personal safety app with one-tap calls and texts to trusted contacts, plus live location on a map.",
    role: "Project lead, with a software engineer",
    technologies: ["React", "Express", "Leaflet", "Google Maps API"],
    githubUrl: "https://github.com/Hack-Knight/Frontend",
    liveUrl: "https://safe-circle-alpha.vercel.app",
    snippet: {
      file: "src/components/Screens/MapScreen.jsx",
      language: "jsx",
      code: `navigator.geolocation.watchPosition(
  (pos) => {
    const coords = { latitude: pos.coords.latitude, longitude: pos.coords.longitude, accuracy: pos.coords.accuracy };
    // ...
    if (me?.id) saveLocation(me.id, coords); // persist my current position
  },
  (err) => setGeoError(err?.message || "Unable to get location"),
  { enableHighAccuracy: false, timeout: 15000, maximumAge: 5000 }
);`,
    },
    featured: true,
    status: "published",
    visual: "safety",
  },
  {
    id: "speakeasy",
    title: "Speakeasy",
    category: "Live captions & translation",
    description:
      "Real-time captions for live speech, with translation into other languages. Built at SBU Hacks.",
    role: "Solo project",
    technologies: [
      "React",
      "TypeScript",
      "Web Speech API",
      "Google Cloud Translation",
      "Google Generative AI",
    ],
    githubUrl: "https://github.com/RamsesCode/SBU-Hacks-Frontend",
    snippet: {
      file: "real-time-captioner/src/hooks/useSpeechRecognition.ts",
      language: "ts",
      code: `const recognition = new SpeechRecognition();
recognition.continuous = continuous;
recognition.interimResults = interimResults;
recognition.lang = language;
recognition.maxAlternatives = 1;`,
    },
    featured: true,
    status: "published",
    visual: "captions",
  },
  {
    id: "portfolio",
    title: "RamsesCode.dev",
    category: "This site",
    description:
      "This portfolio, built with Next.js and GSAP. Motion adapts to reduced-motion settings, and the content works without JavaScript.",
    role: "Designed and built solo",
    technologies: ["Next.js", "React", "TypeScript", "GSAP"],
    githubUrl: "https://github.com/RamsesCode/Ramsescode.dev",
    liveUrl: "https://www.ramsescode.dev",
    snippet: {
      file: "src/hooks/use-scroll-scene.ts",
      language: "ts",
      code: `media.add(
  {
    desktop: "(min-width: 960px)",
    mobile: "(max-width: 959px)",
    reducedMotion: "(prefers-reduced-motion: reduce)",
  },
  (context) => {
    if (context.conditions?.reducedMotion) return;
    return build({ root, isDesktop: Boolean(context.conditions?.desktop) });
  },
);`,
    },
    featured: true,
    status: "published",
    visual: "portfolio",
  },
];
