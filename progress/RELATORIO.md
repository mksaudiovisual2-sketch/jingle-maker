# Relatório: MKS Áudio Marketing

## O que foi entendido

### Objetivo do produto
- **Plataforma SaaS** para empresas gerarem **letras de jingle** (texto), não áudio.
- A automação para em **geração de texto**; a produção de áudio é **manual** (depois, com outras IAs).
- Fluxo: criar conta → escolher plano → gerar letras → salvar projetos → solicitar produção manual → acompanhar status.

### Arquitetura acordada
- **Monorepo**: `apps/frontend`, `apps/backend`, `packages/config`.
- **Frontend**: React + Vite + TypeScript.
- **Backend**: NestJS + TypeScript.
- **Banco**: PostgreSQL.
- **ORM**: Prisma.
- **Auth**: JWT.
- Estrutura pensada para escalar (SaaS real).

### Regras de negócio
- **Usuário**: id, nome, email, senha, plano, role (admin | client), createdAt.
- **Planos**: Start (3 gerações/mês), Pro (10/mês), Premium (ilimitado). Controle de limite **mensal**.
- **Projeto de jingle**: briefing (nomeEmpresa, segmento, estilo, publicoAlvo, diferenciais), letraGerada, status (draft → aguardando_producao → em_producao → finalizado).
- Só pode gerar letra se estiver dentro do limite do plano.
- Cliente pode editar briefing antes de gerar de novo; admin pode alterar status.
- **JingleGeneratorService**: gera letra por **templates por estilo** (animado, emocional, moderno), sem IA externa ainda; estrutura em verso, refrão e call to action; arquitetura preparada para conectar OpenAI depois.

### Endpoints
- Auth: `POST /auth/register`, `POST /auth/login`, `GET /auth/me`.
- Jingles: `POST /jingles`, `GET /jingles`, `GET /jingles/:id`, `PATCH /jingles/:id`, `POST /jingles/:id/solicitar-producao`, `POST /jingles/:id/regenerar`.
- Admin: `GET /admin/jingles`, `PATCH /admin/jingles/:id/status`.
- Planos: `GET /plans`.

### Futuro (deixar preparado)
- Stripe, webhooks, créditos, upload de áudio final, área do produtor, multi-tenant.

---

## O que foi feito

### Monorepo
- `package.json` raiz com workspaces (`apps/*`, `packages/*`).
- Scripts: `dev`, `dev:backend`, `dev:frontend`, `build`, `db:generate`, `db:migrate`, `db:studio`.
- `.gitignore` e pasta `progress/`.

### packages/config
- Definição dos planos (slug, name, generationsPerMonth).
- Helpers: `getPlanBySlug`, `isUnlimitedPlan`.
- Export em `index.ts`.

### Backend (apps/backend)
- **Prisma**: schema com `User`, `Jingle`, `UsageCount`; enums Role, JingleStatus, JingleEstilo.
- **PrismaModule** global e **PrismaService**.
- **Auth**: RegisterDto, LoginDto, AuthService (bcrypt + JWT), AuthController, JwtStrategy, JwtAuthGuard (global), Public/CurrentUser/Roles decorators, RolesGuard, endpoint `GET /auth/me`.
- **Users**: UsageService (contagem mensal, canGenerate, incrementUsage).
- **Plans**: PlansService, PlansController, GET /plans (público).
- **Jingles**: CreateJingleDto, UpdateJingleDto, UpdateStatusDto; JinglesService (create com checagem de limite, findAll, findOne, update, solicitarProducao, getUsage, regenerate); JingleGeneratorService (templates por estilo, LetraEstruturada); JinglesController com todas as rotas, incluindo `POST /jingles/:id/regenerar`; rotas protegidas por JWT.
- **Admin**: AdminController (GET list + PATCH status), AdminService, rota protegida por RolesGuard (admin).
- **App**: ValidationPipe global, CORS, APP_GUARD JwtAuthGuard.
- **Seed**: usuário admin (admin@mks.app / admin123).
- **.env.example** com DATABASE_URL, JWT_SECRET, PORT, FRONTEND_URL.

### Frontend (apps/frontend)
- **Vite + React + TypeScript**, proxy `/api` → backend.
- **AuthContext**: login, register, logout, token no localStorage, user derivado de `/auth/me` (plano real do banco).
- **API client** (`lib/api.ts`): auth (`/auth/login`, `/auth/register`, `/auth/me`), plans, jingles (list, get, usage, create, update, solicitarProducao, regenerar) e `adminApi` (listar jingles + atualizar status).
- **Rotas**: login, register, plans (públicas); área privada com Layout (header com nav e logout).
- **Páginas**: Login, Register, Dashboard (uso do mês + projetos recentes), JinglesList, JingleNew (formulário de briefing + limite), JingleDetail (briefing editável + botão “Salvar briefing e gerar novamente” + letra + “Solicitar produção”), Plans (cards dos planos), **AdminJingles** (rota `/admin`).
- **UX**: tema escuro, exibição “X de Y usadas” no dashboard, na criação e no header; link para área admin visível apenas para `role = admin`.

### Documentação
- **README.md** na raiz: setup, regras, endpoints, conta admin, futuro.

---

## O que falta fazer

### Para rodar de ponta a ponta
1. **Ambiente**: criar `.env` em `apps/backend` a partir de `.env.example` e configurar PostgreSQL.
2. **DB**: rodar `npm run db:migrate` (ou equivalente no backend) e `npm run db:seed`.
3. **Dependências**: garantir `npm install` na raiz (workspaces) e que o backend resolva `@mks/config` (workspace ou `file:../../packages/config` se necessário).

### Melhorias e complementos
4. **Editar briefing e gerar novamente**: hoje o PATCH atualiza o projeto, mas não regera a letra; falta fluxo “editar briefing → gerar nova letra” (pode consumir cota de novo ou ter regra específica).
5. **Exibir plano no header**: o frontend usa plano vindo do JWT (payload básico); o plano real está no banco — considerar endpoint “me” ou incluir plano no token após login.
6. **Testes**: unitários e e2e no backend; testes no frontend (opcional).
7. **Validação e UX**: mensagens de erro mais claras; loading states consistentes; feedback após “Solicitar produção”.
8. **Admin**: tela no frontend para admin alterar status dos jingles (hoje só via API).
9. **Preparação para futuro**: placeholders/comentários já existem para Stripe, webhooks, créditos, upload de áudio, área do produtor; implementação real fica para o roadmap.

### Não feito (propositalmente)
- Integração com IA externa (OpenAI): arquitetura pronta no JingleGeneratorService.
- Stripe, webhooks, créditos: apenas preparação conceitual/estrutural.
- Multi-tenant: schema atual por usuário; evolução futura.

---

## Resumo

| Área           | Status | Observação |
|----------------|--------|------------|
| Monorepo       | Feito  | Workspaces e scripts ok |
| packages/config | Feito | Planos centralizados |
| Prisma schema  | Feito  | User, Jingle, UsageCount |
| Auth (JWT)     | Feito  | Register, login, guards, admin |
| Planos e limite| Feito  | UsageService + canGenerate |
| Jingles CRUD   | Feito  | Inclui solicitar-producao |
| JingleGenerator| Feito  | Templates por estilo, sem IA |
| Admin status   | Feito  | PATCH no backend |
| Frontend telas | Feito  | Login, register, dashboard, jingles, planos, detalhe, admin |
| Seed admin     | Feito  | admin@mks.app |
| Rodar local    | Pendente | .env + migrate + seed |
| Editar + regerar letra | Feito  | Regra: regerar consome nova geração e respeita limite mensal |
| Tela admin     | Pendente | Frontend para status |
| Testes         | Pendente | Backend (e frontend opcional) |
| Stripe/créditos/upload | Futuro | Roadmap |

Documento persistido em `progress/RELATORIO.md`.
