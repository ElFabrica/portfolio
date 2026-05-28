export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  current: boolean;
  achievements: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "act-digital",
    role: "Desenvolvedor Full Stack",
    company: "Act Digital",
    period: "ago 2024 → presente",
    current: true,
    achievements: [
      "Liderança técnica nas plataformas N.A.S.A (lead tracking) e NERP, utilizando Next.js, React, TypeScript, Node.js e PostgreSQL.",
      "Construção de features avançadas: CRUD completo de clientes e produtos com upload de imagens para S3, integração com a API do Meta Ads e calendário com agendamento drag-and-drop.",
      "Otimização de performance em apps web e mobile, com UI complexa, gerenciamento de estado robusto e autenticação/segurança via Better Auth + Zod.",
      "Inovação com IA: chat de agendamento integrado ao Gemini 2.5 Flash para automação do atendimento.",
      "Infraestrutura: hardening de segurança, automação de deploy com Coolify e refatorações para escalabilidade.",
    ],
  },
];
