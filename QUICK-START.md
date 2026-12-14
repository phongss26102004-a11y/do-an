# ⚡ Quick Start - 10 Minutes Setup

## 🎯 Goal
Get all new features (CV Analysis, Chat, AI Chatbot) running in 10 minutes

---

## ✅ Step 1: Database Setup (2 min)

```bash
# 1. Start MySQL container
docker-compose up -d mysql

# 2. Wait for MySQL to be ready (should see healthy status)
docker-compose ps mysql

# 3. Run migration script
mysql -h localhost -uroot -p123456 < migration-cv-chat-features.sql
```

**Result**: Database tables created ✅

---

## ✅ Step 2: Backend Configuration (1 min)

```bash
# 1. Set Gemini API key as environment variable
export GEMINI_API_KEY=your_gemini_api_key_here

# Windows PowerShell:
$env:GEMINI_API_KEY="your_gemini_api_key_here"
```

**Result**: API key configured ✅

---

## ✅ Step 3: Start Backend Services (3 min)

```bash
# Start all backend services
docker-compose up -d discovery-server api-gateway profile-service job-service

# Wait for services to be healthy
docker-compose ps

# Check API Gateway logs
docker-compose logs api-gateway | grep "Tomcat started"
```

**Result**: All services running ✅

---

## ✅ Step 4: Start Frontend (2 min)

```bash
# Terminal 1: Start Candidate Frontend
cd front-candicate
npm install
npm run dev
# Access: http://localhost:3000

# Terminal 2: Start Employer Frontend (optional)
cd front-employer
npm install
npm run dev
# Access: http://localhost:3001
```

**Result**: Frontend running ✅

---

## ✅ Step 5: Test Features (2 min)

### Test 1: CV Analysis
```bash
curl -X POST http://localhost:8080/api/cv-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{"cvText": "Senior Java Developer with 10 years experience"}'
```

### Test 2: Chatbot
```bash
curl -X POST http://localhost:8080/api/chatbot/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What jobs are available?"}'
```

### Test 3: WebSocket (in browser console)
```javascript
const ws = new WebSocket('ws://localhost:8080/ws/chat');
ws.onopen = () => console.log('✅ WebSocket Connected!');
ws.onclose = () => console.log('❌ WebSocket Closed');
```

**Result**: All tests passing ✅

---

## 🎉 Success!

All features are now running:

| Feature | URL | Status |
|---------|-----|--------|
| CV Analysis | http://localhost:3000/phan-tich-cv | ✅ |
| AI Chatbot | http://localhost:3000/tro-ly-ai | ✅ |
| Chat | http://localhost:3000/chat/[userId] | ✅ |
| API Gateway | http://localhost:8080 | ✅ |
| Swagger Docs | http://localhost:8080/swagger-ui.html | ✅ |

---

## 🚨 Troubleshooting

### ❌ Gemini API Error
```
Error: "Invalid API key"
→ Check: export GEMINI_API_KEY=YOUR_KEY
```

### ❌ WebSocket Connection Failed
```
Error: "Failed to connect to WebSocket"
→ Check: api-gateway is running (docker-compose ps)
```

### ❌ Database Connection Error
```
Error: "Connection refused"
→ Check: MySQL container is running (docker-compose up -d mysql)
```

### ❌ Port Already in Use
```
Error: "Port 3000 already in use"
→ Solution: Kill process or use different port (npm run dev -- --port 3002)
```

---

## 📚 Next Steps

1. **Explore Features**
   - Test CV upload at `/phan-tich-cv`
   - Try AI Chatbot at `/tro-ly-ai`
   - Test chat with `/chat/2`

2. **Customize Prompts**
   - Edit `CVAnalysisService.java` prompts
   - Modify `ChatbotService.java` prompts
   - Adjust parameters for your needs

3. **Deploy**
   - Push to production Docker registry
   - Update environment variables
   - Configure DNS/domains

4. **Monitor**
   - Set up logging (ELK stack)
   - Monitor API quota usage
   - Track user analytics

---

## 📞 Support Files

- 📖 Full Guide: `IMPLEMENTATION-GUIDE.md`
- 🧪 Test Examples: `API-TEST-EXAMPLES.rest`
- 🐳 Docker Config: `DOCKER-WEBSOCKET-CONFIG.md`
- 📚 Features Doc: `FEATURES-README.md`

---

**Setup Complete! 🚀**

Your job portal now has:
- ✅ AI-powered CV analysis
- ✅ Real-time chat between users
- ✅ AI chatbot for job recommendations
- ✅ Job matching system

Enjoy! 🎊
