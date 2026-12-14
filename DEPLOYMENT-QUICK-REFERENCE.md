# 🚀 Deployment Quick Reference

**TL;DR - Get started in 30 seconds:**

```bash
# Windows
start.bat

# Linux/Mac  
./start.sh
```

Then open: **http://localhost:5173** (Candidate) or **http://localhost:5174** (Employer)

---

## 📋 Pre-Flight Checklist (2 minutes)

- [ ] Docker installed (`docker --version`)
- [ ] Docker Compose installed (`docker-compose --version`)
- [ ] Docker daemon running
- [ ] `.env` file exists (auto-created from `.env.example`)
- [ ] Ports 3306, 5173, 5174, 8080-8085, 8761 available

## 🎯 Start Services (1 minute)

### Windows
```batch
start.bat
```

### Linux/Mac
```bash
chmod +x start.sh
./start.sh
```

**Wait 2-3 minutes for services to be healthy**

## ✅ Verify Deployment (30 seconds)

```bash
# Check all services running
docker-compose ps

# Test API Gateway
curl http://localhost:8080/actuator/health

# View logs if needed
docker-compose logs -f
```

Expected: All containers "Up" or "Up (healthy)"

## 🌐 Access Applications (Instant)

| Application | URL |
|-------------|-----|
| **Candidate Portal** | http://localhost:5173 |
| **Employer Portal** | http://localhost:5174 |
| **API Gateway** | http://localhost:8080 |
| **Swagger Docs** | http://localhost:8080/swagger-ui.html |
| **Eureka Discovery** | http://localhost:8761 |

## 🧪 Test New Features (5 minutes)

### Feature 1: CV Analysis
```bash
curl -X POST http://localhost:8080/api/cv-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{"cvText": "Senior Java Developer with 10 years experience"}'
```
✓ Should return analysis data

### Feature 2: Chatbot
```bash
curl -X POST http://localhost:8080/api/chatbot/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What IT jobs are available?"}'
```
✓ Should return AI response

### Feature 3: WebSocket Chat
- Open browser at http://localhost:5173
- Go to Chat feature
- WebSocket should connect automatically

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Services won't start | Check Docker: `docker ps` |
| Port already in use | `netstat -tuln \| grep :8080` |
| Database connection failed | `docker-compose logs mysql` |
| API not responding | Wait 30s more, check: `docker-compose ps` |
| WebSocket error | Verify Chrome console, check CORS |

## 📝 Common Commands

```bash
# View logs
docker-compose logs -f

# Stop services
docker-compose stop

# Restart services
docker-compose restart

# Remove containers (keep data)
docker-compose down

# Remove everything (WARNING: deletes data)
docker-compose down -v

# Execute command in container
docker-compose exec api-gateway bash

# Connect to database
docker-compose exec mysql mysql -uroot -p123456 recruitment_db
```

## 📊 Expected Services

```
✓ MySQL          (3306)  - Database
✓ Eureka         (8761)  - Service Discovery  
✓ API Gateway    (8080)  - Main API + WebSocket
✓ Identity       (8081)  - Authentication
✓ Company        (8082)  - Companies
✓ Job            (8083)  - Jobs + Chatbot
✓ Profile        (8084)  - Profiles + CV Analysis
✓ Recruitment    (8085)  - Recruitment Details
✓ Frontend-Cand  (5173)  - Candidate Portal
✓ Frontend-Empl  (5174)  - Employer Portal
```

## ⚙️ Configuration

Edit `.env` to customize:
```env
GEMINI_API_KEY=your-key-here
WEBSOCKET_ALLOWED_ORIGINS=your-origins
```

## 📚 Documentation

- **Setup Details**: See `DOCKER-COMPOSE-SETUP.md`
- **Verification**: See `DEPLOYMENT-VERIFICATION.md`
- **Features**: See `FEATURES-README.md`
- **Architecture**: See `ARCHITECTURE.md`

## 🎉 Done!

Your Job Portal is now running with:
- ✅ CV Analysis (Gemini AI)
- ✅ Job Matching
- ✅ Real-time Chat (WebSocket)
- ✅ AI Chatbot
- ✅ All Microservices

**Deployment Time: ~5 minutes total**

