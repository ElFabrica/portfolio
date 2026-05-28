export type StackCategory = {
  id: string;
  label: string;
  items: string[];
};

export const stack: StackCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "Radix UI",
      "Shadcn/UI",
      "Lucide React",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Node.js", "Express.js", "ElysiaJS", "oRPC", "REST APIs"],
  },
  {
    id: "languages",
    label: "Linguagens",
    items: ["JavaScript", "TypeScript", "HTML5 / CSS3", "Java"],
  },
  {
    id: "data",
    label: "Dados",
    items: ["PostgreSQL", "Prisma ORM", "Redis", "Convex"],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    items: [
      "Git / GitHub",
      "Vercel",
      "Docker",
      "Coolify",
      "Better Auth",
      "Zod",
      "Inngest",
    ],
  },
  {
    id: "ai",
    label: "IA",
    items: ["AI SDK", "Gemini 2.5 Flash", "Piper TTS"],
  },
  {
    id: "other",
    label: "Outros",
    items: ["Microfrontends", "Bubble.io (No-Code)", "Linux"],
  },
];
