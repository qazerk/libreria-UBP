# ─── ETAPA 1: CONSTRUCCIÓN ───
FROM python:3.14-slim AS builder

WORKDIR /app

# Instalar herramientas básicas y descargar uv directamente
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Instalar uv usando su instalador oficial standalone
RUN curl -LsSf https://astral.sh/uv/install.sh | sh

# Asegurar que el binario de uv esté disponible en esta etapa
ENV PATH="/root/.local/bin:$PATH"

# Copiar los archivos de dependencias
COPY pyproject.toml uv.lock ./

# Instalar las dependencias en el sitio global del contenedor usando uv
RUN uv pip install --system --no-cache -r pyproject.toml


# ─── ETAPA 2: EJECUCIÓN (IMAGEN FINAL) ───
FROM python:3.14-slim AS runner

WORKDIR /app

# Copiar las librerías instaladas desde la etapa de construcción
COPY --from=builder /usr/local/lib/python3.14/site-packages /usr/local/lib/python3.14/site-packages
COPY --from=builder /usr/local/bin /usr/local/bin

COPY . .

ENV PYTHONUNBUFFERED=1
EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]