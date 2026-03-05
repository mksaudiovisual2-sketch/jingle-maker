# MKS Áudio Marketing

Plataforma SaaS para geração de **letras de jingle** (texto). A produção de áudio é feita manualmente com apoio de outras ferramentas.

## Estrutura (monorepo)

- **apps/backend** — NestJS + Prisma + PostgreSQL + JWT
- **apps/frontend** — React + Vite + TypeScript
- **packages/config** — Configuração compartilhada (planos, etc.)

## Pré-requisitos

- Node.js 18+
- PostgreSQL

## Setup

### 1. Instalar dependências

```bash
npm install
```

### 2. Banco de dados

Crie um banco PostgreSQL e configure em `apps/backend/.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/mks_audio_marketing"
JWT_SECRET="sua-chave-secreta"
PORT=3000
FRONTEND_URL="http://localhost:5173"
```

Copie de `apps/backend/.env.example` se necessário.

```bash
cd apps/backend
npx prisma migrate dev --name init
npx prisma generate
npm run db:seed
```

### 3. Rodar o projeto

Na raiz:

```bash
npm run dev
```

- Frontend: http://localhost:5173  
- Backend: http://localhost:3000  

Ou em terminais separados:

```bash
npm run dev:backend
npm run dev:frontend
```

## Regras de negócio

- **Usuário**: nome, email, senha, plano (start | pro | premium), role (admin | client).
- **Planos**: Start (3 gerações/mês), Pro (10/mês), Premium (ilimitado). Controle por mês via tabela `UsageCount`.
- **Jingle**: briefing (empresa, segmento, estilo, público, diferenciais) → geração de letra (verso, refrão, CTA). Status: draft → aguardando_producao → em_producao → finalizado.
- Cliente gera letra (respeitando limite), edita briefing, solicita produção. Admin altera status.

## Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | /auth/register | Cadastro |
| POST | /auth/login | Login (JWT) |
| GET | /plans | Listar planos (público) |
| POST | /jingles | Criar jingle (gera letra) |
| GET | /jingles | Listar do usuário |
| GET | /jingles/usage | Uso do mês |
| GET | /jingles/:id | Detalhe |
| PATCH | /jingles/:id | Atualizar briefing |
| POST | /jingles/:id/solicitar-producao | Solicitar produção |
| PATCH | /admin/jingles/:id/status | Admin: alterar status |

## Conta admin (seed)

- Email: `admin@mks.app`  
- Senha: `admin123`

## Futuro (preparado)

- Integração Stripe
- Webhooks
- Créditos em vez de limite fixo
- Upload de áudio final
- Área do produtor
