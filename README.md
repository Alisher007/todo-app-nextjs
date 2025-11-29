# 🚀 Django + Next.js Todo App (Dockerized Full-Stack Application)

A production-ready **Django REST API + Next.js (App Router)** Todo application running on:

✅ Django (API)
✅ Next.js (Frontend)
✅ Postgres
✅ Redis (for Celery tasks)
✅ Celery Worker
✅ Nginx Reverse Proxy
✅ Docker Compose (dev & prod)

---

## 📁 Project Structure

```
.
├── backend/               # Django API
├── frontend/              # Next.js App (PNPM monorepo)
├── nginx/                 # Nginx reverse-proxy & SSL config
├── data/                  # Postgres volume
├── docker-compose.dev.yml
├── docker-compose.prod.yml
├── .env.dev
├── .env.prod
└── README.md
```

---

## ⚙️ Tech Stack

### **Backend**

* Django
* Django REST Framework
* JWT authentication
* Celery
* Redis (broker)
* Postgres
* uv + pyproject.toml

### **Frontend**

* Next.js 14 (App Router)
* Next-Auth
* Tailwind CSS
* Shadcn/ui
* PNPM workspaces
* Auto-generated API TypeScript clients

### **Infrastructure**

* Docker & Docker Compose
* Nginx reverse proxy
* Certbot for HTTPS (production)

---

## 🧩 Environment Variables

Both backend and frontend use `.env.prod` or `.env.dev`.
Template file:

```
.env.dev.template
```

Copy your env:

```bash
cp .env.dev.template .env.dev
cp .env.dev.template .env.prod
```

---

## 🐳 Running in Development

### 1. Start all services

```bash
docker-compose -f docker-compose.dev.yml up --build
```

### 2. Services will run at:

| Service     | URL                                                    |
| ----------- | ------------------------------------------------------ |
| Backend API | [http://localhost:8000/api](http://localhost:8000/api) |
| Next.js     | [http://localhost:3000](http://localhost:3000)         |
| PgAdmin     | your own setup (optional)                              |
| Nginx       | not used in dev                                        |

### 3. Apply migrations manually (optional)

```bash
docker exec -it backend uv run python manage.py migrate
```

---

## 🌐 Running in Production

Before deployment update:

* `YOUR_DOMAIN`
* `YOUR_EMAIL`
  inside `docker-compose.prod.yml` (Certbot service).

### Start production stack:

```bash
docker-compose -f docker-compose.prod.yml up --build -d
```

### Production services:

| Service       | URL                 |
| ------------- | ------------------- |
| Nginx (proxy) | https://YOUR_DOMAIN |
| API           | served via Nginx    |
| Next.js       | served via Nginx    |
| Postgres      | internal only       |
| Redis         | internal only       |

### SSL Certificates

Certbot auto-creates certificates using webroot:

```
nginx/certbot/conf
nginx/certbot/www
```

---

## 🧠 How It Works (Architecture)

### **Backend**

* `backend/api` → main Django project
* `backend/todos` → Todo models, views & Celery tasks

Celery worker runs with:

```
celery -A api worker
```

### **Frontend**

Located in:

```
frontend/apps/web
```

Features:

* JWT login via NextAuth custom provider
* Todo CRUD UI
* Shared UI system (packages/ui)
* API TypeScript SDK (packages/types)

### **Shared Structure (PNPM monorepo)**

```
frontend/
├── apps/web      # Next.js frontend
├── packages/ui   # Design system
└── packages/types # Auto-generated API client
```

---

## 📦 Docker Compose Services Explained

### **db**

Postgres 15 database

### **redis**

Message broker for Celery

### **backend**

Django API + Celery config
Runs migrations automatically at startup

### **celery**

Background task processor

### **frontend**

Next.js app with PNPM workspace install

### **nginx**

Reverse proxy for API & frontend
Handles SSL (Certbot)

### **certbot**

Standalone certificate generation

---

## 🧪 Running Tests (Backend)

Inside backend container:

```bash
docker exec -it backend uv run pytest
```

Tests are located under:

```
backend/api/tests
```

---

## 🛠 Makefile Shortcuts (optional)

If you use Makefile, add:

```makefile
dev:
    docker-compose -f docker-compose.dev.yml up --build

prod:
    docker-compose -f docker-compose.prod.yml up --build -d

down:
    docker-compose down
```

---

## 📄 License

MIT License — free to use & modify.

---

## 🙌 Author

Built by **Alisher Khalikulov** — Django & Next.js developer.
template was taken by github - https://github.com/unfoldadmin/turbo

---
