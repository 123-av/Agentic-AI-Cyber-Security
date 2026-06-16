.PHONY: help start stop restart logs status test clean build deploy threat-test verify docs

# Colors for output
BLUE := \033[0;34m
GREEN := \033[0;32m
YELLOW := \033[0;33m
RED := \033[0;31m
NC := \033[0m # No Color

# Project info
PROJECT_NAME := Agentic AI Cyber Security
VERSION := 1.0.0
DATE := $(shell date +'%Y-%m-%d %H:%M:%S')

##@ Help
help: ## Display this help message
	@echo "$(BLUE)╔════════════════════════════════════════════════════════════════╗$(NC)"
	@echo "$(BLUE)║           $(GREEN)$(PROJECT_NAME) - Makefile Help$(BLUE)             ║$(NC)"
	@echo "$(BLUE)╚════════════════════════════════════════════════════════════════╝$(NC)"
	@echo ""
	@echo "$(YELLOW)🚀 QUICK START:$(NC)"
	@echo "  $(GREEN)make start$(NC)            - Start all services"
	@echo "  $(GREEN)make stop$(NC)             - Stop all services"
	@echo "  $(GREEN)make threat-test$(NC)      - Generate real threats"
	@echo ""
	@echo "$(YELLOW)🔧 SYSTEM COMMANDS:$(NC)"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(GREEN)%-15s$(NC) %s\n", $$1, $$2}'
	@echo ""
	@echo "$(YELLOW)📊 EXAMPLES:$(NC)"
	@echo "  $(GREEN)make start$(NC)              - Start system"
	@echo "  $(GREEN)make threat-test$(NC)        - Test threat detection"
	@echo "  $(GREEN)make logs$(NC)               - View all logs"
	@echo "  $(GREEN)make status$(NC)             - Check services"
	@echo "  $(GREEN)make clean$(NC)              - Remove everything"
	@echo ""

##@ System Management
start: ## 🚀 Start all Docker services
	@echo "$(GREEN)Starting all services...$(NC)"
	docker-compose up -d
	@echo "$(GREEN)✅ Services started!$(NC)"
	@echo ""
	@echo "$(BLUE)Access points:$(NC)"
	@echo "  Dashboard: http://localhost:5173"
	@echo "  Backend:   http://localhost:5000"
	@echo "  AI:        http://localhost:8000"
	@echo "  DB:        localhost:27017"

stop: ## ⏹️  Stop all services
	@echo "$(YELLOW)Stopping services...$(NC)"
	docker-compose down
	@echo "$(GREEN)✅ Services stopped!$(NC)"

restart: ## 🔄 Restart all services
	@echo "$(YELLOW)Restarting services...$(NC)"
	docker-compose restart
	@echo "$(GREEN)✅ Services restarted!$(NC)"

status: ## 📊 Check service status
	@echo "$(BLUE)Service Status:$(NC)"
	@docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}" | grep agentic || echo "No services running"
	@echo ""
	@echo "$(BLUE)Docker images:$(NC)"
	@docker images | grep agentic || echo "No images found"

##@ Logs & Monitoring
logs: ## 📋 View all service logs
	@echo "$(BLUE)Showing logs from all services...$(NC)"
	docker-compose logs -f

logs-backend: ## 📋 View backend logs
	docker logs -f agentic-ai-cyber-security-backend-1

logs-frontend: ## 📋 View frontend logs
	docker logs -f agentic-ai-cyber-security-frontend-1

logs-ai: ## 📋 View AI service logs
	docker logs -f agentic-ai-cyber-security-ai-1

logs-db: ## 📋 View database logs
	docker logs -f agentic-ai-cyber-security-mongo-1

##@ Testing & Verification
threat-test: ## 🧪 Generate and test real threats
	@echo "$(GREEN)Running live threat detection...$(NC)"
	@echo "$(BLUE)This will generate 15 real threats and analyze them$(NC)"
	@echo ""
	python live_threat_detection.py

verify: ## ✅ Verify system is working
	@echo "$(BLUE)Verifying system health...$(NC)"
	@echo ""
	@echo "$(YELLOW)1. Checking Docker services...$(NC)"
	@docker ps --format "{{.Names}}: {{.Status}}" | grep -c "agentic-ai" > /dev/null && echo "   $(GREEN)✅ Docker services running$(NC)" || echo "   $(RED)❌ Docker services not running$(NC)"
	@echo ""
	@echo "$(YELLOW)2. Checking Backend API...$(NC)"
	@curl -s http://localhost:5000 > /dev/null && echo "   $(GREEN)✅ Backend responding$(NC)" || echo "   $(RED)❌ Backend not responding$(NC)"
	@echo ""
	@echo "$(YELLOW)3. Checking Frontend...$(NC)"
	@curl -s http://localhost:5173 > /dev/null && echo "   $(GREEN)✅ Frontend responding$(NC)" || echo "   $(RED)❌ Frontend not responding$(NC)"
	@echo ""
	@echo "$(YELLOW)4. Checking AI Service...$(NC)"
	@curl -s http://localhost:8000/docs > /dev/null && echo "   $(GREEN)✅ AI service responding$(NC)" || echo "   $(RED)❌ AI service not responding$(NC)"
	@echo ""
	@echo "$(GREEN)✅ System verification complete!$(NC)"

test-api: ## 🔌 Test API endpoints
	@echo "$(BLUE)Testing API endpoints...$(NC)"
	@echo ""
	@echo "$(YELLOW)GET /$(NC)"
	@curl -s http://localhost:5000
	@echo ""
	@echo ""
	@echo "$(GREEN)✅ API test complete$(NC)"

test-threat: ## 🚨 Create test threat
	@echo "$(BLUE)Creating test threat...$(NC)"
	@curl -X POST http://localhost:5000/api/threat/create \
		-H "Content-Type: application/json" \
		-d '{"sourceIP":"203.0.113.42","location":"China","attackType":"SQL Injection","severity":"High"}'
	@echo ""
	@echo "$(GREEN)✅ Test threat created$(NC)"

##@ Building & Deployment
build: ## 🏗️  Build Docker images
	@echo "$(GREEN)Building Docker images...$(NC)"
	docker-compose build
	@echo "$(GREEN)✅ Build complete!$(NC)"

rebuild: ## 🔨 Rebuild everything from scratch
	@echo "$(YELLOW)Full rebuild starting...$(NC)"
	docker-compose down -v
	docker-compose up --build -d
	@echo "$(GREEN)✅ Rebuild complete!$(NC)"

deploy-dev: ## 🚀 Deploy to development
	@echo "$(BLUE)Deploying to development...$(NC)"
	docker-compose -f docker-compose.yml up -d
	@echo "$(GREEN)✅ Development deployment complete!$(NC)"

deploy-prod: ## 🚀 Deploy to production (Requires manual setup)
	@echo "$(YELLOW)Production deployment requires manual configuration$(NC)"
	@echo "See COMPLETE_SYSTEM_GUIDE.md for production deployment steps"

##@ Cleanup & Maintenance
clean: ## 🧹 Remove all containers and volumes
	@echo "$(RED)WARNING: This will remove all data!$(NC)"
	@read -p "Are you sure? (y/n) " -n 1 -r; \
	echo; \
	if [[ $$REPLY =~ ^[Yy]$$ ]]; then \
		echo "$(YELLOW)Cleaning up...$(NC)"; \
		docker-compose down -v; \
		echo "$(GREEN)✅ Cleanup complete!$(NC)"; \
	else \
		echo "$(BLUE)Cleanup cancelled$(NC)"; \
	fi

prune: ## 🧹 Prune unused Docker resources
	@echo "$(YELLOW)Pruning Docker resources...$(NC)"
	docker system prune -f
	@echo "$(GREEN)✅ Prune complete!$(NC)"

remove-images: ## 🗑️  Remove all Agentic AI images
	@echo "$(YELLOW)Removing Agentic AI images...$(NC)"
	docker images | grep agentic | awk '{print $$3}' | xargs docker rmi -f 2>/dev/null || true
	@echo "$(GREEN)✅ Images removed!$(NC)"

##@ Documentation & Info
info: ## ℹ️  Show project information
	@echo "$(BLUE)╔════════════════════════════════════════════════════════╗$(NC)"
	@echo "$(BLUE)║              $(GREEN)Project Information$(BLUE)                   ║$(NC)"
	@echo "$(BLUE)╚════════════════════════════════════════════════════════╝$(NC)"
	@echo ""
	@echo "$(YELLOW)Project:$(NC) $(PROJECT_NAME)"
	@echo "$(YELLOW)Version:$(NC) $(VERSION)"
	@echo "$(YELLOW)Last Updated:$(NC) $(DATE)"
	@echo ""
	@echo "$(YELLOW)Services:$(NC)"
	@echo "  • Frontend: React 19 + Vite (Port 5173)"
	@echo "  • Backend: Node.js 18 + Express (Port 5000)"
	@echo "  • AI: Python FastAPI (Port 8000)"
	@echo "  • Database: MongoDB (Port 27017)"
	@echo ""
	@echo "$(YELLOW)Key Features:$(NC)"
	@echo "  • Real-time threat detection (< 100ms)"
	@echo "  • 6-agent AI pipeline"
	@echo "  • Global threat mapping"
	@echo "  • Automated response"
	@echo ""
	@echo "$(YELLOW)Documentation:$(NC)"
	@echo "  • COMPLETE_SYSTEM_GUIDE.md - Full documentation"
	@echo "  • QUICK_REFERENCE.md - Quick reference"
	@echo "  • README.md - Project overview"
	@echo ""

docs: ## 📚 Open documentation
	@echo "$(BLUE)Available documentation:$(NC)"
	@ls -lh *.md | awk '{print "  " $$9 " (" $$5 ")"}'

open-dashboard: ## 🌐 Open dashboard in browser
	@echo "$(BLUE)Opening dashboard...$(NC)"
	start http://localhost:5173

open-api: ## 🌐 Open API documentation
	@echo "$(BLUE)Opening API docs...$(NC)"
	start http://localhost:8000/docs

##@ Development
dev-backend: ## 💻 Start backend in development mode
	@echo "$(GREEN)Starting backend in dev mode...$(NC)"
	cd backend && npm install && node server.js

dev-frontend: ## 💻 Start frontend in development mode
	@echo "$(GREEN)Starting frontend in dev mode...$(NC)"
	cd frontend && npm install && npm run dev

dev-ai: ## 💻 Start AI service in development mode
	@echo "$(GREEN)Starting AI service in dev mode...$(NC)"
	cd ai-agents && python main.py

##@ Package Management
npm-install: ## 📦 Install npm dependencies
	@echo "$(BLUE)Installing npm dependencies...$(NC)"
	@echo "  Backend..."
	@cd backend && npm install
	@echo "  Frontend..."
	@cd frontend && npm install
	@echo "$(GREEN)✅ npm dependencies installed$(NC)"

pip-install: ## 📦 Install Python dependencies
	@echo "$(BLUE)Installing Python dependencies...$(NC)"
	cd ai-agents && pip install -r requirements.txt
	@echo "$(GREEN)✅ Python dependencies installed$(NC)"

##@ Diagnostics
ps: ## 📊 Show running processes (Docker)
	@echo "$(BLUE)Running Docker processes:$(NC)"
	docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

ps-all: ## 📊 Show all Docker containers (including stopped)
	@echo "$(BLUE)All Docker containers:$(NC)"
	docker ps -a --format "table {{.Names}}\t{{.Status}}"

network: ## 🌐 Show Docker networks
	@echo "$(BLUE)Docker networks:$(NC)"
	docker network ls | grep agentic

volumes: ## 💾 Show Docker volumes
	@echo "$(BLUE)Docker volumes:$(NC)"
	docker volume ls | grep agentic

df: ## 💾 Show disk usage
	@echo "$(BLUE)Docker disk usage:$(NC)"
	docker system df

##@ Quick Commands
dashboard: ## 🎯 Open dashboard and show status
	@echo "$(GREEN)Opening dashboard and checking status...$(NC)"
	@docker ps | grep agentic-ai-cyber-security-frontend-1 > /dev/null || make start
	@echo "$(BLUE)Dashboard: http://localhost:5173$(NC)"
	start http://localhost:5173

quick-test: ## ⚡ Quick system test
	@echo "$(GREEN)Running quick test...$(NC)"
	@make verify
	@echo ""
	@echo "$(YELLOW)System ready for testing!$(NC)"
	@echo "$(BLUE)Try: make threat-test$(NC)"

debug: ## 🐛 Enable debug mode and show logs
	@echo "$(RED)Debug Mode - Showing all logs$(NC)"
	docker-compose logs -f

##@ Information
version: ## 📌 Show version
	@echo "$(BLUE)$(PROJECT_NAME) v$(VERSION)$(NC)"

date: ## 📅 Show current date/time
	@echo "$(DATE)"

paths: ## 📁 Show important paths
	@echo "$(BLUE)Important paths:$(NC)"
	@echo "  Frontend: $(PWD)/frontend"
	@echo "  Backend:  $(PWD)/backend"
	@echo "  AI:       $(PWD)/ai-agents"
	@echo "  Docs:     $(PWD)/*.md"

##@ .DEFAULT
.DEFAULT_GOAL := help

# Silent mode for certain commands
.SILENT: help info status ps df logs

# Phony targets that don't represent actual files
.PHONY: help start stop restart status logs logs-backend logs-frontend logs-ai logs-db threat-test verify test-api test-threat build rebuild deploy-dev deploy-prod clean prune remove-images info docs open-dashboard open-api dev-backend dev-frontend dev-ai npm-install pip-install ps ps-all network volumes df dashboard quick-test debug version date paths

# Help footer
.PHONY: footer
endif:
	@echo ""
	@echo "$(BLUE)════════════════════════════════════════════════════════════════$(NC)"
	@echo "$(GREEN)🎉 For more info, run: make help$(NC)"
	@echo "$(BLUE)════════════════════════════════════════════════════════════════$(NC)"
