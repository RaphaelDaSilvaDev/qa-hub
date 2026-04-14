# 📨 QA Hub - Executor Worker

Microserviço em **Python** especializado na execução de jobs assíncronos de automação.

<div align="center">

![Python](https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54)
![RabbitMQ](https://img.shields.io/badge/Rabbitmq-FF6600?style=for-the-badge&logo=rabbitmq&logoColor=white)
![Pydantic](https://img.shields.io/badge/pydantic-%23E92063.svg?style=for-the-badge&logo=pydantic&logoColor=white)

</div>

## ⚙️ Funcionamento
O Worker consome mensagens da fila `automation_queue` do **RabbitMQ**.
1. Recebe o comando (ex: `robot -v URL:...`).
2. Inicia o processo de execução.
3. Cronometra o tempo de execução.
4. Captura o log gerado.
5. Faz um **PATCH** de volta para o Backend informando o resultado.

## 📦 Tecnologias
- **Python 3.14+**
- **RabbitMQ (aio-pika)**: Comunicação assíncrona.
- **Subprocess**: Para disparar os comandos de automação.
- **Pydantic**: Validação de dados de entrada.

## 💡 Exemplo de Payload de Entrada
```json
{
  "execution_id": "uuid-123",
  "command": "robot -d ./logs automations/web.robot",
  "params": { "URL": "https://google.com" }
}
```