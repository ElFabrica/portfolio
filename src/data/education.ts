export type EducationItem = {
  id: string;
  degree: string;
  institution: string;
  period: string;
  notes?: string[];
};

export type Language = {
  name: string;
  level: string;
  proficiency: number; // 0..5
};

export const education: EducationItem[] = [
  {
    id: "bai-piit",
    degree: "Bacharelado em Inteligência Artificial (B.A.I)",
    institution: "Piauí Instituto de Tecnologia (PIIT)",
    period: "previsão: ago 2029",
    notes: [
      "Autodidata em React, React Native e ecossistema Node.js.",
      "Certificações Rocketseat, Udemy e Alura — incluindo Administração de Sistemas Linux.",
    ],
  },
];

export const languages: Language[] = [
  { name: "Português", level: "Nativo", proficiency: 5 },
  { name: "Inglês", level: "Técnico / Intermediário", proficiency: 3 },
];
