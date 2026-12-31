# Dashboard Financeiro

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)

> **Aviso:** Este projeto ainda está em fase inicial de desenvolvimento. Novas funcionalidades, telas e ajustes na API estão sendo adicionados continuamente.

## Sobre o projeto
Aplicação web para controle e visualização de finanças pessoais, estruturada com separação entre backend (API em Node.js) e frontend.

## Funcionalidades (Roadmap)
- [x] Configuração inicial do servidor Node.js com Nodemon
- [x] Estruturação de pastas (Backend, Frontend e Prisma)
- [ ] Configuração do banco de dados com Prisma
- [ ] Criação das rotas e controllers de receitas e despesas
- [ ] Integração do frontend com a API
- [ ] Gráficos e resumo financeiro no dashboard

## Tecnologias utilizadas
* **Backend:** Node.js, Nodemon
* **Banco de Dados / ORM:** Prisma
* **Frontend:** HTML5, CSS3, JavaScript

## Estrutura de pastas
```text
dashboard_financeiro/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routers/
│   │   └── app.js
│   └── server.js
├── frontend/
│   ├── css/
│   ├── js/
│   └── index.html
├── prisma/
├── tests/
└── package.json
