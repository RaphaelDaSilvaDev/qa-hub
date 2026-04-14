# --- Estágio 1: Base ---
FROM python:3.12-slim AS base

RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    chromium \
    chromium-driver \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Instala o Poetry de forma global
RUN pip install --no-cache-dir poetry

# --- Estágio 2: Development ---
FROM base AS development
COPY . .

RUN pip install watchfiles

RUN poetry config virtualenvs.create false
RUN poetry config installer.max-workers 10
RUN poetry install --only main --no-interaction --no-ansi --without dev

CMD ["python3", "worker.py"]

# --- Estágio 3: Production ---
FROM base AS production

ENV PYTHONPATH=/app/src

COPY pyproject.toml poetry.lock* ./

RUN poetry config virtualenvs.create false \
    && poetry install --no-root --without dev --no-interaction --no-ansi

COPY . .

CMD ["python3", "worker.py"]