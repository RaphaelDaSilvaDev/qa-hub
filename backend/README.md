# ⚙️ QA Hub - Backend API (NestJS)


Esta é a API central do ecossistema, desenvolvida com NestJS e Prisma ORM. Ela atua como o orquestrador entre a interface do usuário e o worker de execução.

<div align="center">

![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![Postgres](https://img.shields.io/badge/postgres-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![Swagger](https://img.shields.io/badge/-Swagger-%23Clojure?style=for-the-badge&logo=swagger&logoColor=white)

</div>

## 📂 Estrutura de Módulos (/src)
O backend utiliza uma arquitetura modular para separar as responsabilidades:

* **Admin & Roles:** Gestão de usuários, permissões e status de contas.

* **Auth:** Sistema de autenticação (Signup/Signin) e gestão de perfil.

* **Automation:** Core do sistema, onde são cadastradas as automações principais.

* **Automation-Fields:** Gerencia os parâmetros dinâmicos que cada automação pode receber.

* **Automation-Execution:** Histórico detalhado de quem rodou o quê, quando e qual foi o resultado.

* **Automation-Queue:** Integração com o RabbitMQ para despacho de jobs.

## 📑 Documentação da API (Swagger)
A API utiliza Swagger para documentação interativa. Com o servidor rodando, acesse:
👉 http://localhost:3000/api#/

### Endpoints Principais
| Categoria | Ação | Rota Principal |
| :--- | :--- | :--- |
| **Autenticação** | Criar conta e realizar Login | `POST /auth/signup`, `POST /auth/signin` |
| **Gestão de Usuários** | Listar todos e gerenciar status | `GET /admin/user/all`, `PATCH /admin/user/{id}/status` |
| **Automações** | Cadastrar e listar scripts | `POST /automation/create`, `GET /automation/all` |
| **Parâmetros** | Configurar campos dinâmicos | `POST /automation-fields/create` |
| **Execução** | Disparar Automação | `POST /automation-execution/create` |
| **Monitoramento** | Consultar Status e Logs | `GET /automation-execution/check-status/{id}` |

## 🛠️ Tecnologias & Ferramentas

**Framework:** NestJS (Node.js)

**ORM:** Prisma (PostgreSQL)

**Containerização:** Docker (com suporte a .devcontainer para VS Code)

**Padronização:** ESLint, Prettier e EditorConfig

**Task Runner:** Nodemon para desenvolvimento local