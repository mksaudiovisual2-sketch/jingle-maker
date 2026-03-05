# Changelog – Progresso das tasks

Use este arquivo para marcar tarefas concluídas (copie a linha da task e adicione data).

## Formato

```
- [x] 1.1 Configurar ambiente local (2025-03-04)
- [ ] 1.2 Ajustar workspace @mks/config
```

## Concluídas

- [x] 1.1 Configurar ambiente local — `.env` criado em `apps/backend` a partir de `.env.example`
- [x] 1.2 Ajustar workspace @mks/config — backend usa `"file:../../packages/config"`
- [x] 1.3 Migração inicial — `prisma/migrations/20250304000000_init/migration.sql` criada; schema `UsageCount` ajustado (userId não único)
- [x] 2.1 Endpoint GET /auth/me — implementado; retorna usuário com plano real do banco
- [x] 2.2 Exibir plano e uso no header — frontend chama /auth/me ao carregar e após login/register; Layout exibe "X de Y" ou "X usadas" (ilimitado)
- [x] SETUP.md em progress/ — passos para npm install, DATABASE_URL, migrate, seed e npm run dev
- [x] 2.3 Editar briefing e regerar letra — backend com `POST /jingles/:id/regenerar` consumindo nova geração e respeitando limite; frontend com briefing editável e botão “Salvar briefing e gerar novamente” na tela de detalhe
- [x] 3.1/3.2 Área admin e filtros — backend com `GET /admin/jingles` (filtros por status e busca) e PATCH de status; frontend com rota `/admin`, tabela de todos os jingles com cliente e status editável, link visível apenas para admin
