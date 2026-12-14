# ✅ Docker Compose Deployment Verification Checklist

Complete this checklist to verify your Docker Compose deployment is working correctly.

---

## 📋 Pre-Deployment Checklist

### Environment & Prerequisites
- [ ] Docker is installed (`docker --version`)
- [ ] Docker Compose is installed (`docker-compose --version`)
- [ ] Docker daemon is running (`docker ps` works)
- [ ] `.env` file exists in project root
- [ ] `docker-compose.yml` exists
- [ ] Migration scripts exist:
  - [ ] `init-db.sql`
  - [ ] `migration-cv-chat-features.sql`
- [ ] 4GB+ RAM available
- [ ] Required ports available (3306, 5173, 5174, 8080-8085, 8761)

### File Structure
```
DoAn/
├── docker-compose.yml         ✓
├── .env                        ✓
├── .env.example               ✓
├── init-db.sql                ✓
├── migration-cv-chat-features.sql ✓
├── start.sh                   ✓
├── start.bat                  ✓
└── server/
    ├── api-gateway/
    ├── profile-service/
    ├── job-service/
    └── ...
```

---

## 🚀 Deployment Steps

### Step 1: Start Services
```bash
# On Linux/Mac
./start.sh

# On Windows
start.bat
```

**Verification:**
- [ ] Command runs without errors
- [ ] Services start downloading images (first run only)
- [ ] No port conflicts displayed

### Step 2: Verify Docker Containers

```bash
docker-compose ps
```

**Expected Output:**
```
NAME                         STATUS              PORTS
mysql                        Up (healthy)        0.0.0.0:3306->3306/tcp
discovery-server             Up (healthy)        0.0.0.0:8761->8761/tcp
api-gateway                  Up (healthy)        0.0.0.0:8080->8080/tcp
identity-service             Up                  0.0.0.0:8081->8081/tcp
company-service              Up                  0.0.0.0:8082->8082/tcp
job-service                  Up                  0.0.0.0:8083->8083/tcp
profile-service              Up                  0.0.0.0:8084->8084/tcp
recruitment-details-service  Up                  0.0.0.0:8085->8085/tcp
front-candicate              Up                  0.0.0.0:5173->80/tcp
front-employer               Up                  0.0.0.0:5174->80/tcp
```

**Verification:**
- [ ] All containers showing "Up" status
- [ ] MySQL and API Gateway showing "(healthy)"
- [ ] All ports correctly mapped

---

## 🗄️ Database Verification

### Test 1: MySQL Connection

```bash
# Option 1: Using docker-compose
docker-compose exec mysql mysql -uroot -p123456 -e "SELECT VERSION();"

# Option 2: Using MySQL client
mysql -h localhost -u root -p123456 -e "SELECT VERSION();"
```

**Expected:** MySQL version number displayed

### Test 2: Database Existence

```bash
docker-compose exec mysql mysql -uroot -p123456 -e "SHOW DATABASES;"
```

**Expected Output:**
```
+--------------------+
| Database           |
+--------------------+
| information_schema |
| mysql              |
| performance_schema |
| recruitment_db     |
| sys                |
+--------------------+
```

- [ ] `recruitment_db` database exists

### Test 3: Tables Created

```bash
docker-compose exec mysql mysql -uroot -p123456 -D recruitment_db -e "SHOW TABLES;"
```

**Expected Tables:**
- [ ] `users`
- [ ] `profiles`
- [ ] `jobs`
- [ ] `companies`
- [ ] `applications`
- [ ] `cv_analysis_results` (NEW)
- [ ] `job_matching_results` (NEW)
- [ ] `chat_messages` (NEW)
- [ ] `chatbot_conversations` (NEW)
- [ ] `user_activity_log` (NEW)

### Test 4: Table Structure

```bash
# Check CV Analysis Results table
docker-compose exec mysql mysql -uroot -p123456 -D recruitment_db -e "DESCRIBE cv_analysis_results;"

# Check Chat Messages table
docker-compose exec mysql -uroot -p123456 -D recruitment_db -e "DESCRIBE chat_messages;"

# Check Chatbot Conversations table
docker-compose exec mysql -uroot -p123456 -D recruitment_db -e "DESCRIBE chatbot_conversations;"
```

**Verification:**
- [ ] All required columns present
- [ ] Correct data types
- [ ] Foreign keys defined

---

## 🔌 API Connectivity Tests

### Test 1: API Gateway Health

```bash
curl http://localhost:8080/actuator/health
```

**Expected Response:**
```json
{"status":"UP"}
```

- [ ] Status is "UP"
- [ ] Response time < 1s

### Test 2: Service Discovery (Eureka)

```bash
curl http://localhost:8761/
```

**Expected:**
- [ ] HTML page showing Eureka dashboard
- [ ] Registered services listed

### Test 3: API Gateway with Detail

```bash
curl http://localhost:8080/actuator/health/liveness
curl http://localhost:8080/actuator/health/readiness
```

**Expected:**
- [ ] Liveness status: "UP"
- [ ] Readiness status: "UP"

---

## 🧪 Feature Testing

### Test 1: CV Analysis API

```bash
curl -X POST http://localhost:8080/api/cv-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{"cvText": "Senior Java Developer with 10 years experience in Spring Boot"}'
```

**Expected:**
- [ ] Response received (not 404 or 500)
- [ ] Gemini API response with analysis
- [ ] Proper JSON format

**Response Example:**
```json
{
  "success": true,
  "data": {
    "overallJobFitScore": 85,
    "keySkills": ["Java", "Spring Boot"],
    "experienceLevel": "senior"
  }
}
```

### Test 2: Job Matching API

```bash
curl -X POST http://localhost:8080/api/cv-analysis/match-job \
  -H "Content-Type: application/json" \
  -d '{
    "cvText": "Senior Java Developer with 10 years experience",
    "jobDescription": "Senior Java Developer needed. Required: Java 21, Spring Boot 3, Docker"
  }'
```

**Expected:**
- [ ] Response received
- [ ] Match percentage provided (0-100)
- [ ] Recommendations included

### Test 3: AI Chatbot API

```bash
curl -X POST http://localhost:8080/api/chatbot/ask \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What IT jobs are available?",
    "jobContext": "Available positions: Java Developer, Frontend React Developer, DevOps Engineer"
  }'
```

**Expected:**
- [ ] Response received
- [ ] AI answer provided
- [ ] Contextual recommendations

### Test 4: WebSocket Connection

```bash
# Using wscat (npm install -g wscat)
wscat -c ws://localhost:8080/ws/chat

# Expected prompts:
# < WS_OPEN
# >

# Send CONNECT frame:
CONNECT
accept-version:1.0,1.1,1.2

# Expected response:
CONNECTED
version:1.2
```

- [ ] WebSocket connects successfully
- [ ] STOMP handshake completes
- [ ] Connection remains active

---

## 🌐 Frontend Tests

### Test 1: Access Candidate Portal

- [ ] Open http://localhost:5173
- [ ] Page loads without errors
- [ ] Navigation menu visible
- [ ] "Phân tích CV" menu item present
- [ ] "Trợ lý AI" menu item present

### Test 2: Access Employer Portal

- [ ] Open http://localhost:5174
- [ ] Page loads without errors
- [ ] Portal specific features visible

### Test 3: Frontend Network Requests

Open browser Developer Tools (F12) → Network tab

- [ ] Check no 404 errors for API calls
- [ ] Check no CORS errors
- [ ] Check WebSocket connection: Status 101 (Switching Protocols)

---

## 🐛 Troubleshooting Tests

### Test 1: Check Service Logs

```bash
# View all logs
docker-compose logs --tail 50

# View specific service
docker-compose logs api-gateway

# Real-time logs
docker-compose logs -f
```

**Check For:**
- [ ] No error messages (ERROR level)
- [ ] Services registered with Eureka
- [ ] Database connections established
- [ ] Gemini API key recognized

### Test 2: Verify Environment Variables

```bash
docker-compose exec api-gateway env | grep -E "GEMINI|SPRING"
```

**Expected:**
- [ ] GEMINI_API_KEY is set
- [ ] SPRING_PROFILES_ACTIVE=docker
- [ ] Database URL configured

### Test 3: Network Connectivity

```bash
# Test inter-container communication
docker-compose exec api-gateway ping mysql
docker-compose exec api-gateway curl http://discovery-server:8761

# Test database from API Gateway
docker-compose exec api-gateway ping mysql:3306
```

- [ ] All pings successful
- [ ] Service URLs resolvable
- [ ] No network isolation issues

### Test 4: Port Verification

```bash
# List all listening ports
netstat -tuln | grep LISTEN

# Check specific ports
netstat -tuln | grep 8080
netstat -tuln | grep 3306
```

**Expected Ports Open:**
- [ ] 3306 (MySQL)
- [ ] 8080 (API Gateway)
- [ ] 8081-8085 (Services)
- [ ] 5173 (Frontend Candidate)
- [ ] 5174 (Frontend Employer)
- [ ] 8761 (Eureka)

---

## 📊 Performance Verification

### Test 1: API Response Times

```bash
time curl http://localhost:8080/actuator/health
```

- [ ] Response time < 100ms

### Test 2: Database Query Performance

```bash
docker-compose exec mysql mysql -uroot -p123456 -D recruitment_db -e "SELECT COUNT(*) FROM users;"
```

- [ ] Query completes quickly
- [ ] No timeout errors

### Test 3: Memory Usage

```bash
docker stats
```

- [ ] API Gateway memory: < 1GB
- [ ] MySQL memory: < 1GB
- [ ] Services healthy despite usage

---

## 🔐 Security Verification

### Test 1: API Key Configuration

```bash
docker-compose exec profile-service env | grep GEMINI_API_KEY
```

- [ ] Gemini API key is set
- [ ] Key is not empty
- [ ] Key matches your configuration

### Test 2: CORS Configuration

Check that cross-origin requests work:

```bash
curl -H "Origin: http://localhost:5173" \
     -H "Access-Control-Request-Method: GET" \
     -H "Access-Control-Request-Headers: Content-Type" \
     -X OPTIONS http://localhost:8080/api/jobs
```

- [ ] Responds with CORS headers
- [ ] Origin is allowed

### Test 3: Database Credentials

```bash
# Verify default credentials work
docker-compose exec mysql mysql -uroot -p123456 -e "SELECT USER();"
```

- [ ] Default credentials working
- [ ] For production: change credentials in .env

---

## ✨ Full Feature Verification

### Feature: CV Analysis
- [ ] Upload page accessible at `/phan-tich-cv`
- [ ] Can paste CV text
- [ ] Analysis completes without errors
- [ ] Results displayed properly

### Feature: Job Matching
- [ ] CV analysis results include job matching
- [ ] Match percentage calculated
- [ ] Recommendations provided

### Feature: Chat
- [ ] Chat interface accessible
- [ ] WebSocket connection established
- [ ] Can send/receive messages
- [ ] Messages persisted in database

### Feature: AI Chatbot
- [ ] Chatbot page accessible at `/tro-ly-ai`
- [ ] Can ask questions
- [ ] AI responses received
- [ ] Responses are contextual

---

## 📝 Post-Verification Steps

### Create Verification Report

```bash
# Capture system info
echo "=== Deployment Verification Report ===" > deployment-report.txt
echo "Date: $(date)" >> deployment-report.txt
echo "" >> deployment-report.txt
echo "Docker Version:" >> deployment-report.txt
docker --version >> deployment-report.txt
echo "Docker Compose Version:" >> deployment-report.txt
docker-compose --version >> deployment-report.txt
echo "" >> deployment-report.txt
echo "Service Status:" >> deployment-report.txt
docker-compose ps >> deployment-report.txt
```

### Save Baseline Logs

```bash
# Save baseline logs for future comparison
docker-compose logs > baseline-logs.txt
```

### Document Issues

If any tests fail:
- [ ] Document specific test that failed
- [ ] Capture error messages
- [ ] Check DOCKER-COMPOSE-SETUP.md troubleshooting section
- [ ] Open issue with logs and error details

---

## ✅ Final Checklist

- [ ] All containers running and healthy
- [ ] All databases created and tables present
- [ ] API Gateway responding to requests
- [ ] CV Analysis API working
- [ ] Chatbot API working
- [ ] WebSocket chat working
- [ ] Frontend portals accessible
- [ ] New features visible in UI
- [ ] No error messages in logs
- [ ] Performance acceptable
- [ ] Security credentials properly set

---

## 🎉 Deployment Complete!

If all checks pass, your Job Portal deployment is ready for:
- Development and testing
- Integration with CI/CD pipeline
- Production deployment (after security review)

**Next Steps:**
1. Review FEATURES-README.md for feature documentation
2. Test all new features thoroughly
3. Perform load testing if needed
4. Set up monitoring and alerting
5. Deploy to production with additional security measures

---

## 📞 Support

If verification fails:
1. Check DOCKER-COMPOSE-SETUP.md troubleshooting section
2. Review logs: `docker-compose logs -f`
3. Check specific service: `docker-compose logs <service-name>`
4. Verify environment variables: `docker-compose exec <service> env`
5. Test connectivity: `docker-compose exec <service> curl <url>`

