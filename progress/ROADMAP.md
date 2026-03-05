# Roadmap: MKS Áudio Marketing

Roadmap em tarefas sequenciais para seguir task por task. Cada item é uma unidade de trabalho sugerida.

---

## Fase 1 — Rodar e estabilizar

| # | Task | Descrição | Critério de conclusão |
|---|------|-----------|------------------------|
| 1.1 | **Configurar ambiente local** | Criar `apps/backend/.env` com DATABASE_URL (PostgreSQL), JWT_SECRET, PORT, FRONTEND_URL. Garantir que o banco existe. | Backend e frontend sobem sem erro. |
| 1.2 | **Ajustar workspace @mks/config** | Se o backend não resolver `@mks/config`, usar `"@mks/config": "file:../../packages/config"` em `apps/backend/package.json` ou configurar workspaces. | `npm run dev:backend` inicia e importa planos. |
| 1.3 | **Rodar migrações e seed** | Na raiz ou em `apps/backend`: `npx prisma migrate dev`, `npx prisma generate`, `npm run db:seed`. | Tabelas criadas e admin@mks.app pode fazer login. |
| 1.4 | **Teste manual E2E** | Cadastro, login, criar jingle, ver uso, solicitar produção, (opcional) alterar status como admin via API. | Fluxo principal funciona no navegador. |

---

## Fase 2 — Regras e UX

| # | Task | Descrição | Critério de conclusão |
|---|------|-----------|------------------------|
| 2.1 | **Endpoint “me” (perfil)** | GET /auth/me (ou /users/me) retornando usuário atual com plano real do banco. | Frontend pode exibir plano correto no header. |
| 2.2 | **Exibir plano e uso no header** | Usar “me” ou dados já disponíveis para mostrar plano e “X de Y usadas” (ou “ilimitado”) no Layout. | Usuário vê limite sem entrar no dashboard. |
| 2.3 | **Editar briefing e regerar letra** | Regra adotada: **regerar consome mais uma geração** e respeita o limite mensal do plano. Implementado endpoint `POST /jingles/:id/regenerar` e fluxo na tela de detalhe com briefing editável. | Cliente consegue ajustar briefing e obter nova letra conforme regra. |
| 2.4 | **Mensagens de erro e loading** | Padronizar mensagens de erro da API (ex.: 403 limite, 404 projeto) e estados de loading nos botões/telas. | Erros legíveis e sem tela travada. |

---

## Fase 3 — Admin e operação

| # | Task | Descrição | Critério de conclusão |
|---|------|-----------|------------------------|
| 3.1 | **Área admin no frontend** | Rota /admin (só para role admin): listar jingles (todos ou filtros), alterar status em formulário ou dropdown. Chamar PATCH /admin/jingles/:id/status. | Admin altera status pela interface. |
| 3.2 | **Listagem admin com filtros** | Filtro por status (draft, aguardando_producao, etc.) e busca por empresa. (**Implementado junto com 3.1 na tela AdminJingles**) | Operação diária mais rápida. |

---

## Fase 4 — Qualidade e preparação para produção

| # | Task | Descrição | Critério de conclusão |
|---|------|-----------|------------------------|
| 4.1 | **Testes backend** | Testes unitários para AuthService, JinglesService, UsageService, JingleGeneratorService; 1–2 e2e para auth e criação de jingle. | CI pode rodar testes. |
| 4.2 | **Variáveis e segurança** | JWT_SECRET forte em produção; CORS restrito a domínio real; revisar exposição de dados (ex.: não retornar senha). | Checklist de deploy seguro atendido. |
| 4.3 | **Documentação de API** | Swagger/OpenAPI no NestJS ou README com exemplos de request/response para cada endpoint. | Desenvolvedores conseguem integrar pela doc. |

---

## Fase 5 — Futuro (quando priorizar)

| # | Task | Descrição |
|---|------|-----------|
| 5.1 | **Integrar IA (OpenAI)** | Trocar/suplementar JingleGeneratorService por chamada a OpenAI; manter interface (verso, refrão, CTA). |
| 5.2 | **Stripe** | Planos como produtos; checkout; webhook para atualizar plano do usuário. |
| 5.3 | **Sistema de créditos** | Substituir “X gerações por mês” por saldo de créditos (compráveis ou inclusos no plano). |
| 5.4 | **Upload de áudio final** | Campo/entidade para produtor anexar arquivo de áudio ao jingle (status finalizado). |
| 5.5 | **Área do produtor** | Login/role produtor; ver fila “aguardando_producao”; marcar em produção / finalizado; upload de áudio. |
| 5.6 | **Multi-tenant** | Se for “empresa” com vários usuários: modelo Organization, vínculo User–Organization, escopo de jingles por organização. |

---

## Como usar este roadmap

- **Agora**: seguir Fase 1 na ordem (1.1 → 1.4).
- **Depois**: Fase 2 (2.1 → 2.4), depois Fase 3, 4 e 5 conforme prioridade.
- Ao concluir uma task, marcar no próprio arquivo (ex.: `[x] 1.1`) ou manter um `progress/CHANGELOG.md` com data e task concluída.

Persistido em `progress/ROADMAP.md`.
