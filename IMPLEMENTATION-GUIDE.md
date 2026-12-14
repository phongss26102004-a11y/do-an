# 📱 Job Portal - New Features Implementation Guide

## 🎯 Overview
This guide covers implementing 4 major features:
1. **CV Analysis** - Gemini AI-powered CV analysis & job matching
2. **WebSocket Chat** - Real-time user-to-employer chat
3. **AI Chatbot** - Job recommendations & career advice
4. **Frontend Menu** - UI navigation updates

---

## 1️⃣ BACKEND SETUP

### Step 1: Add Maven Dependencies

Add to `pom.xml` in **profile-service** and **job-service**:

```xml
<!-- Gemini AI API -->
<dependency>
    <groupId>com.google.cloud</groupId>
    <artifactId>google-generativeai</artifactId>
    <version>0.2.3</version>
</dependency>

<!-- PDF Processing -->
<dependency>
    <groupId>org.apache.pdfbox</groupId>
    <artifactId>pdfbox</artifactId>
    <version>3.0.0</version>
</dependency>

<!-- DOC Processing -->
<dependency>
    <groupId>org.apache.poi</groupId>
    <artifactId>poi-ooxml</artifactId>
    <version>5.0.0</version>
</dependency>

<!-- WebSocket -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-websocket</artifactId>
</dependency>
```

### Step 2: Database Migration

Run the SQL script to create new tables:
```sql
-- Execute migration-cv-chat-features.sql
```

Tables created:
- `cv_analysis_results` - CV analysis data
- `job_matching_results` - Job match scores
- `chat_messages` - Chat conversation history
- `chatbot_conversations` - Chatbot query logs

### Step 3: Create Application Properties

Add to `application-local.yml`:
```yaml
gemini:
  api:
    key: YOUR_GEMINI_API_KEY  # Replace with your key
    model: gemini-2.5-flash
```

---

## 2️⃣ BACKEND IMPLEMENTATION

### CV Analysis Service

**Location**: `profile-service/src/main/java/com/kachina/service/CVAnalysisService.java`

**API Endpoints**:
- `POST /api/cv-analysis/analyze` - Analyze CV text
- `POST /api/cv-analysis/upload` - Upload and analyze CV file
- `POST /api/cv-analysis/match-job` - Match CV with job description

**Usage Example**:
```bash
curl -X POST http://localhost:8080/api/cv-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{"cvText": "..."}'
```

### WebSocket Chat

**Location**: `api-gateway/src/main/java/com/kachina/config/WebSocketConfig.java`

**WebSocket Endpoint**: `ws://localhost:8080/ws/chat`

**STOMP Topics**:
- `/app/chat/send` - Send message
- `/topic/messages/{receiverId}` - Subscribe to receive messages
- `/user/{userId}/queue/messages` - Private user queue

**Usage Example**:
```javascript
// Connect to WebSocket
const client = new StompJs.Client({
  brokerURL: 'ws://localhost:8080/ws/chat'
});

// Send message
client.publish({
  destination: '/app/chat/send',
  body: JSON.stringify({
    senderId: 1,
    receiverId: 2,
    message: 'Hello!'
  })
});
```

### AI Chatbot Service

**Location**: `job-service/src/main/java/com/kachina/service/ChatbotService.java`

**API Endpoints**:
- `POST /api/chatbot/ask` - Ask job questions
- `POST /api/chatbot/recommendations` - Get job recommendations

**Usage Example**:
```bash
curl -X POST http://localhost:8080/api/chatbot/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What jobs match my skills?"}'
```

---

## 3️⃣ FRONTEND SETUP

### Step 1: Install Dependencies

```bash
npm install stompjs ws lucide-react
```

### Step 2: Create New Components

Created files:
- `/pages/cv-analysis/CVAnalysisPage.tsx`
- `/pages/chat/ChatPage.tsx`
- `/pages/ai-chatbot/ChatbotPage.tsx`

### Step 3: Update Routes

Modified `src/router/routes.tsx` to add:
```typescript
- /phan-tich-cv (CV Analysis)
- /chat/:receiverId (Chat)
- /tro-ly-ai (AI Chatbot)
```

### Step 4: Update Navigation Menu

Modified `src/layout/components/header/navLinks.ts` to add menu items

---

## 4️⃣ API INTEGRATION

### CV Analysis Flow

```
User Upload CV 
    ↓
Backend extracts text from PDF/DOC
    ↓
Send to Gemini API with prompt
    ↓
Parse response & store in DB
    ↓
Display analysis results to user
```

### Job Matching Flow

```
CV Analysis Result
    ↓
Get Job Description
    ↓
Send both to Gemini API
    ↓
Calculate match score (0-100)
    ↓
Store results & display suggestions
```

### Chat Flow

```
Frontend connects to WebSocket
    ↓
STOMP handshake with broker
    ↓
Subscribe to user's message queue
    ↓
Send messages via /app/chat/send
    ↓
Receive via /user/{userId}/queue/messages
    ↓
Store in database for history
```

### Chatbot Flow

```
User asks question
    ↓
Query database for job context
    ↓
Send to Gemini with job info
    ↓
Parse AI response
    ↓
Return recommendations
```

---

## 5️⃣ TESTING

### Test CV Analysis
```bash
curl -X POST http://localhost:8080/api/cv-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{"cvText": "Software Engineer with 5 years experience"}'
```

### Test Chat Connection
```javascript
const ws = new WebSocket('ws://localhost:8080/ws/chat');
ws.onopen = () => console.log('Connected');
```

### Test Chatbot
```bash
curl -X POST http://localhost:8080/api/chatbot/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What IT jobs are available?"}'
```

---

## 6️⃣ DEPLOYMENT CHECKLIST

- [ ] Add all Maven dependencies
- [ ] Run database migration script
- [ ] Configure Gemini API key in properties
- [ ] Deploy backend microservices (Docker)
- [ ] Build and deploy frontend (Docker/Nginx)
- [ ] Test all API endpoints
- [ ] Verify WebSocket connections
- [ ] Test file upload functionality
- [ ] Monitor logs for errors
- [ ] Set up API rate limiting (Gemini)

---

## 7️⃣ SECURITY CONSIDERATIONS

1. **API Keys**: Keep Gemini API key in environment variables, not in code
2. **File Upload**: Validate file types, scan for malware
3. **WebSocket**: Authenticate all connections, validate sender/receiver IDs
4. **Rate Limiting**: Limit API calls to Gemini (quota)
5. **Data Privacy**: Encrypt sensitive data in transit & at rest

---

## 8️⃣ FUTURE ENHANCEMENTS

- [ ] Video interview analysis
- [ ] Resume optimization suggestions
- [ ] AI interview prep
- [ ] Skill gap analysis
- [ ] Career path recommendations
- [ ] Integration with LinkedIn
- [ ] Mobile app notifications
- [ ] Payment gateway for premium features

---

## 📞 SUPPORT

For issues or questions:
1. Check application logs
2. Verify Gemini API quota
3. Test endpoints with Postman
4. Check WebSocket connection
5. Verify CORS settings

