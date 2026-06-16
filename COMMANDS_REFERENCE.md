# 🚀 AGENTIC AI - QUICK COMMANDS REFERENCE

## USING MAKEFILE (Recommended)

### Start/Stop Services
```
make start          # Start all services
make stop           # Stop all services
make restart        # Restart services
make status         # Check service status
```

### Testing & Verification
```
make threat-test    # Run live threat detection
make verify         # Verify system is working
make test-api       # Test API endpoints
make quick-test     # Quick system test
```

### Logs & Monitoring
```
make logs           # View all logs
make logs-backend   # View backend logs
make logs-frontend  # View frontend logs
make logs-ai        # View AI logs
make logs-db        # View database logs
make debug          # Debug mode with full logs
```

### Build & Deploy
```
make build          # Build Docker images
make rebuild        # Full rebuild from scratch
make deploy-dev     # Deploy to development
```

### Cleanup & Maintenance
```
make clean          # Remove all containers
make prune          # Remove unused resources
make remove-images  # Remove all images
```

### Information & Documentation
```
make help           # Show this help
make info           # Show project info
make docs           # List documentation
make paths          # Show important paths
make version        # Show version
```

### Open Services
```
make open-dashboard # Open dashboard in browser
make open-api       # Open API documentation
make dashboard      # Open dashboard + check status
```

---

## USING DOCKER COMPOSE DIRECTLY

### Service Management
```
docker-compose up -d                # Start all services (background)
docker-compose down                 # Stop all services
docker-compose ps                   # Show running services
docker-compose logs -f              # View logs
docker-compose restart              # Restart services
docker-compose up --build -d        # Rebuild and start
docker-compose down -v              # Stop and remove volumes
```

### Individual Services
```
docker-compose up -d backend        # Start only backend
docker-compose up -d frontend       # Start only frontend
docker-compose up -d ai             # Start only AI
docker-compose up -d mongo          # Start only database
```

### Logs
```
docker logs -f agentic-ai-cyber-security-backend-1
docker logs -f agentic-ai-cyber-security-frontend-1
docker logs -f agentic-ai-cyber-security-ai-1
docker logs -f agentic-ai-cyber-security-mongo-1
```

---

## USING WINDOWS BATCH SCRIPT

```
setup.bat           # Interactive menu with options
```

This provides a user-friendly menu for:
- Starting/stopping services
- Running tests
- Viewing logs
- Rebuilding
- Cleanup
- Opening dashboard

---

## THREAT DETECTION

### Run Live Threat Detector
```
python live_threat_detection.py
```

Outputs:
- 15 real threats with full analysis
- Analysis time per threat
- Model learning metrics
- All 6 agents' analysis

### Run Threat Resolution
```
python real_threat_resolution.py
```

Outputs:
- Threat resolution playbooks
- Response automation
- Incident response procedures

---

## API TESTING

### Test Backend
```
curl http://localhost:5000
```

### Test API Endpoint
```
curl -X GET http://localhost:5000/api/threat/all
```

### Create Test Threat
```
curl -X POST http://localhost:5000/api/threat/create \
  -H "Content-Type: application/json" \
  -d '{"sourceIP":"203.0.113.42","location":"China","attackType":"SQL Injection","severity":"High"}'
```

### Get All Threats
```
curl http://localhost:5000/api/threat/all
```

---

## DOCKER DIAGNOSTICS

### Check Running Containers
```
docker ps
docker ps -a                       # Show all containers
```

### Check Images
```
docker images
docker images | grep agentic
```

### Check Volumes
```
docker volume ls
docker volume ls | grep agentic
```

### Check Networks
```
docker network ls
docker network inspect threat-network
```

### Disk Usage
```
docker system df
```

### Remove Resources
```
docker system prune -f             # Remove unused
docker system prune -a -f          # Remove all unused
```

---

## DEVELOPMENT MODE

### Backend Development
```
cd backend
npm install
node server.js
```

### Frontend Development
```
cd frontend
npm install
npm run dev
```

### AI Service Development
```
cd ai-agents
pip install -r requirements.txt
python main.py
```

---

## ENVIRONMENT & CONFIGURATION

### Environment Variables
```
Copy .env.example to .env
Edit .env with your values
```

### Available Variables
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/threat-detection
LOG_LEVEL=info
ENABLE_THREAT_LEARNING=true
ENABLE_AUTO_RESPONSE=true
```

---

## COMMON WORKFLOWS

### Fresh Start
```
make clean          # Remove everything
make start          # Start fresh
```

### Test Threat Detection
```
make start          # Ensure services running
make threat-test    # Run detector
```

### Verify System
```
make verify         # Check all services
make test-api       # Test API
make quick-test     # Full quick test
```

### Debug Issues
```
make logs           # View all logs
make status         # Check status
make debug          # Debug mode
```

### Full Rebuild
```
make stop           # Stop services
make remove-images  # Remove images
make build          # Build fresh
make start          # Start fresh
```

---

## DASHBOARD & WEB INTERFACES

### Dashboard (React)
```
http://localhost:5173
```

### Backend API
```
http://localhost:5000
```

### AI Service Docs (Swagger)
```
http://localhost:8000/docs
```

### API Interactive Docs (ReDoc)
```
http://localhost:8000/redoc
```

---

## PERFORMANCE MONITORING

### Check Container Stats
```
docker stats
docker stats agentic-ai-cyber-security-backend-1
```

### Timeline View
```
docker events
```

---

## ADVANCED COMMANDS

### Execute Command in Container
```
docker exec -it agentic-ai-cyber-security-backend-1 bash
docker exec -it agentic-ai-cyber-security-ai-1 python -c "import os; print(os.environ)"
```

### Database Access
```
docker exec -it agentic-ai-cyber-security-mongo-1 mongosh
```

### View Container Filesystem
```
docker exec agentic-ai-cyber-security-backend-1 ls -la /app
```

---

## QUICK TROUBLESHOOTING

| Issue | Solution |
|-------|----------|
| Services not running | `make start` |
| Port already in use | `docker-compose restart` |
| Database connection error | `docker logs -f mongo-1` |
| Frontend not loading | `make open-dashboard` |
| API not responding | `make verify` |
| Need to see errors | `make logs` |
| Clean reinstall | `make clean; make start` |

---

## FILE REFERENCE

| Command | What It Does |
|---------|------------|
| `make help` | Show all available commands |
| `setup.bat` | Interactive menu (Windows) |
| `Makefile` | Command automation |
| `.env.example` | Environment template |
| `docker-compose.yml` | Docker configuration |
| `COMPLETE_SYSTEM_GUIDE.md` | Full documentation |
| `QUICK_REFERENCE.md` | Quick lookup |

---

## 💡 TIPS

1. **Use `make help`** to see all available commands
2. **Use `setup.bat`** for interactive menu on Windows
3. **Use `make threat-test`** to generate real threats
4. **Use `make logs`** when debugging
5. **Use `make verify`** to check system health
6. **Use `make clean`** for fresh start

---

**🚀 Start with:** `make start` then `make threat-test`
