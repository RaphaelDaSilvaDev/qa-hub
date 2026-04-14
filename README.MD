# QA Automation Hub 🚀

Sistema centralizado para mapeamento, execução e monitoramento de automações de QA.

<div align="center">

![Status](https://img.shields.io/badge/Em%20Desenvolvimento-9F9FED?style=for-the-badge)
![Maintained](https://img.shields.io/badge/Maintained-033F63?style=for-the-badge)
![Author](https://img.shields.io/badge/Raphael%20da%20Silva-7A7265?style=for-the-badge)

</div>

## 📋 Sobre o Projeto
O objetivo deste ecossistema é permitir que qualquer membro do time execute automações complexas com apenas um clique, sem necessidade de conhecimento técnico sobre scripts ou ambientes locais, centralizando logs e métricas de sucesso.

## 🏗️ Arquitetura do Sistema
O projeto é dividido em 3 serviços principais que se comunicam de forma assíncrona:

1.  **Backend (NestJS):** O cérebro do sistema. Gerencia autenticação, cadastro de automações/parâmetros e armazena o histórico de execuções.
2.  **Frontend (React/Vite):** Interface intuitiva para o usuário disparar automações e visualizar dashboards de métricas.
3.  **Worker (Python):** O executor. Escuta a fila do RabbitMQ, executa os processos de automação e reporta os resultados de volta ao backend.

O projeto foi desenhado para rodar de forma integrada. A saúde de um serviço depende diretamente da disponibilidade dos outros, conforme a hierarquia abaixo:

- Infraestrutura (Base): PostgreSQL (Dados) e RabbitMQ (Mensageria).

- Backend (Orquestrador): Depende do PostgreSQL para persistência.

- Worker (Executor): Depende do RabbitMQ (para receber ordens) e do PostgreSQL (para atualizar status/logs).

- Frontend (Interface): Depende do Backend (API) para funcionar.

### Fluxo de Dados
`Usuário (Front)` -> `API (Back)` -> `Fila (RabbitMQ)` -> `Executor (Worker)` -> `Feedback (Back)`

## 🛠️ Stack Tecnológica
* **Linguagens:** TypeScript (Node.js/React), Python.
* **Frameworks:** NestJS, Vite, Tailwind CSS.
* **Mensageria:** RabbitMQ.
* **Banco de Dados:** PostgreSQL.
* **Infraestrutura:** Docker & Docker Compose.

## 🚀 Como Rodar o Ambiente Completo
Certifique-se de ter o **Docker** e **Docker Compose** instalados.

1. Clone o repositório:
   ```bash
   git clone <url-do-repo>
   ```

2. Suba todos os containers:
   ```bash
   docker-compose up -d
   ```

3. Links e Documentação:
   ```bash
   Frontend: http://localhost:5173

   API (Swagger): http://localhost:3000/api

   RabbitMQ Management: http://localhost:15672 (Caso queira monitorar a fila manualmente)
   ```

## 📂 Estrutura do Repositório
Bash
```
├── backend/     # API NestJS (Porta 3000)
├── frontend/    # Interface React/Vite (Porta 5173)
├── worker/      # Executor Python (Consumidor RabbitMQ)
└── docker-compose.yml # Orquestrador do ambiente
```