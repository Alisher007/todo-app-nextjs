FROM python:3.13-slim-bookworm

ENV PYTHONUNBUFFERED=1
ENV UV_PROJECT_ENVIRONMENT=/.venv

WORKDIR /app

# Add a non-root user
RUN addgroup --gid 1000 appgroup && \
    adduser --uid 1000 --ingroup appgroup --shell /bin/bash --disabled-password --gecos "" appuser && \
    # Ensure appuser has permissions for the virtual environment and app directory
    chown -R appuser:appgroup /app

COPY pyproject.toml uv.lock ./
COPY wait-for-it.sh /wait-for-it.sh
RUN chmod +x /wait-for-it.sh

RUN pip install uv && \
    uv venv && \
    uv sync

EXPOSE 8000

# Switch to the non-root user for running the application
USER appuser