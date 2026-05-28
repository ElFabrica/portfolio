export type Project = {
  id: string;
  index: string;
  year: string;
  title: string;
  tags: string[];
  description: string;
  stack: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    id: "dt-money",
    index: "01",
    year: "2025",
    title: "DT Money App",
    tags: ["mobile", "finanças"],
    description:
      "Aplicativo mobile para gestão financeira pessoal com autenticação de usuário, consumo de API REST para registro de receitas e despesas, e UX focada no fluxo mobile.",
    stack: ["React Native", "TypeScript", "Axios", "REST API"],
    href: "https://github.com/ElFabrica",
  },
  {
    id: "notion-clone",
    index: "02",
    year: "2025",
    title: "Notion Clone",
    tags: ["colaborativo", "realtime"],
    description:
      "Editor colaborativo moderno com UI complexa, gerenciamento de estado avançado e sincronização em tempo real entre usuários via backend Convex.",
    stack: ["Next.js", "TypeScript", "Convex", "Tailwind", "Shadcn/UI"],
    href: "https://github.com/ElFabrica",
  },
  {
    id: "realtime-chat",
    index: "03",
    year: "2024",
    title: "Realtime Chat",
    tags: ["websockets", "alta performance"],
    description:
      "Chat com comunicação bidirecional em tempo real, explorando tecnologias de alta performance — servidor ElysiaJS e pub/sub com Redis.",
    stack: ["TypeScript", "ElysiaJS", "Redis", "WebSockets"],
    href: "https://github.com/ElFabrica",
  },
];
