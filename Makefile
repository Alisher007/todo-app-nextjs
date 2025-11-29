.PHONY: help start stop restart status logs health setup format lint test test-cov clean

# Default target
help: ## Show this help message
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}'

# Service management
up: ## Start all services
	docker-compose -f docker-compose.dev.yml up
down: ## Stop all services
	docker-compose -f docker-compose.dev.yml down
upd: ## Start all services
	docker-compose -f docker-compose.dev.yml up -d
upbuild: ## Start all services
	docker-compose -f docker-compose.dev.yml up --build


makemigrations: ## Stop all services
	docker-compose -f docker-compose.dev.yml exec backend uv run -- python manage.py makemigrations
migrate: ## Stop all services
	docker-compose -f docker-compose.dev.yml exec backend uv run -- python manage.py migrate
createsuperuser: ## Stop all services
	docker-compose -f docker-compose.dev.yml exec backend uv run -- python manage.py createsuperuser

restart: ## Restart all services
	docker compose restart

status: ## Show service status
	docker compose ps

logs: ## Show service logs
	docker compose logs -f

# Cleanup
clean: ## Clean up everything
	docker compose down -v
	docker system prune -f