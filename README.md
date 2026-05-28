# Portfolio — Arthur Fabrícyo

Portfolio pessoal construído em **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**, baseado no artifact HTML original. O conteúdo é totalmente desacoplado da apresentação: dados em `src/data/`, componentes em `src/components/`.

## Stack

- Next.js 16 · React 19 · TypeScript
- Tailwind CSS v4 (configuração CSS-first via `@theme` em `globals.css`)
- `next/font/google` para Inter + JetBrains Mono
- `lucide-react` para ícones
- 100% Server Components (sem JS de cliente)

## Estrutura

```
src/
├── app/
│   ├── layout.tsx        # Fontes, metadata, <html lang="pt-BR">
│   ├── page.tsx          # Composição da home
│   └── globals.css       # Tokens de design (@theme) + keyframes
├── components/
│   ├── layout/           # Header, Footer
│   ├── sections/         # Hero, About, Stack, Projects, Experience, Education, Contact
│   └── ui/               # Primitivas reutilizáveis (SectionHeading, Terminal, TechChip, ...)
├── data/                 # Conteúdo do portfolio (edite aqui para mudar texto/projetos)
│   ├── profile.ts
│   ├── nav.ts
│   ├── stack.ts
│   ├── projects.ts
│   ├── experience.ts
│   └── education.ts
└── lib/
    └── cn.ts             # Helper de concatenação de classes
```

## Como adicionar / editar conteúdo

- **Novo projeto** → edite `src/data/projects.ts`
- **Nova entrada de experiência** → edite `src/data/experience.ts`
- **Stack** → edite `src/data/stack.ts`
- **Bio, links sociais, e-mail** → edite `src/data/profile.ts`
- **Paleta de cores** → edite o bloco `@theme` em `src/app/globals.css`

## Comandos

```bash
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run start    # serve o build
npm run lint     # ESLint
```
