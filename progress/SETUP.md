# Setup rápido – MKS Áudio Marketing

Execute na **raiz do projeto** (onde está o `package.json` com workspaces).

## 1. Dependências

```bash
npm install
```

## 2. Banco de dados

- Crie um banco PostgreSQL (ex.: `mks_audio_marketing`).
- Ajuste `apps/backend/.env` com a sua `DATABASE_URL`:
  - Exemplo: `postgresql://postgres:senha@localhost:5432/mks_audio_marketing`

## 3. Migração e seed

```bash
cd apps/backend
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
cd ../..
```

Ou, para desenvolvimento (cria migração se precisar):

```bash
cd apps/backend
npx prisma migrate dev --name init
npx prisma db seed
cd ../..
```

## 4. Rodar o projeto

Na raiz:

```bash
npm run dev
```

- Frontend: http://localhost:5173  
- Backend: http://localhost:3000  

**Login admin (após seed):** `admin@mks.app` / `admin123`

## Problemas comuns

- **npm não encontrado:** use o terminal onde o Node/npm está no PATH (ex.: CMD, Git Bash ou terminal do VS Code).
- **Erro ao conectar no banco:** confira usuário, senha, host e nome do banco em `DATABASE_URL`.
- **@mks/config não resolve:** o backend usa `"file:../../packages/config"`; rode `npm install` na raiz.
