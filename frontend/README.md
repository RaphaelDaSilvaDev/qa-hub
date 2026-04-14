# 💻 QA Hub - Dashboard Interface

Interface moderna para gestão e monitoramento de testes de qualidade, focada em simplicidade e usabilidade.

<div align="center">

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/AI%20%2B%20Human%20Refactor-304C89?style=for-the-badge)

</div>

## ✨ O que mudou?
Este frontend foi remodelado para focar na **execução simplificada**:
* **Remoção:** Páginas de criação manual de steps (agora o foco é mapear scripts existentes).
* **Novo:** Botão "Executar Agora" com modal de parâmetros dinâmicos.
* **Dashboard:** Focado em tempo de execução e taxa de sucesso/falha das automações mapeadas.

## 🎨 Funcionalidades
- **One-Click Execution**: Dispare automações sem abrir o terminal.
- **Log Viewer**: Visualize o log de execução diretamente no dashboard.
- **Métricas Reais**: Gráficos de performance das automações.

## 🛠️ Tecnologias
- React 18 + Vite
- TypeScript
- Tailwind CSS
- Lucide React (Ícones)
- Axios (Integração com API)

## 🤖 Desenvolvimento e Evolução

* Este projeto teve seu ponto de partida gerado por Inteligência Artificial, focado em acelerar o prototipagem da interface e estrutura inicial.

* Atualmente, o projeto está em uma fase de refatoração e adaptação manual (estimada em 40%-60% de alteração do código original) para:

* Remoção de componentes genéricos: Exclusão de páginas e fluxos que não se aplicam ao mapeamento de automações.

* Integração de Regras de Negócio: Ajuste dos tipos e estados para refletir fielmente os parâmetros das automações de QA.

* Conexão com Backend Real: Substituição de mocks por chamadas à API NestJS.

* Personalização de UX: Refinamento de fluxos de execução e visualização de logs para atender à realidade dos QAs.