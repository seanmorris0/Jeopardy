# Stage 1: Build dependencies
FROM python:3.9-alpine AS builder

RUN apk add --no-cache \
    gcc \
    python3-dev \
    musl-dev \
    postgresql-dev

WORKDIR /usr/src/app

COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

# Stage 2: Runtime
FROM python:3.9-alpine

RUN apk add --no-cache \
    postgresql-client \
    netcat-openbsd

WORKDIR /usr/src/app

# Copy application first
COPY . .

# Copy only built dependencies from builder
COPY --from=builder /root/.local /root/.local

ENV PATH=/root/.local/bin:$PATH
ENV PYTHONUNBUFFERED=1

RUN chmod +x ./entrypoint.sh

# Expose port
EXPOSE 5000

CMD ["./entrypoint.sh"]
