# 🚀 Job Portal - Enhanced Features

## New Features Added ✨

### 1. 📄 CV Analysis with AI
- **Technology**: Gemini 2.5-Flash API
- **Features**:
  - Upload CV (PDF/DOC) or paste text
  - AI analyzes skills, experience level, job fit
  - Provides improvement suggestions
  - Returns structured analysis data

**Endpoints**:
- `POST /api/cv-analysis/upload` - Upload CV file
- `POST /api/cv-analysis/analyze` - Analyze text CV
- `POST /api/cv-analysis/match-job` - Match CV with job description

**Frontend**: `/phan-tich-cv` (CV Analysis page)

---

### 2. 💼 Job Matching
- **Compare** candidate CV vs Job Description
- **Calculate** match score (0-100%)
- **Identify** matching and missing skills
- **Suggest** improvements and training needs
- **Recommend** if candidate is ready for role

**Response Format**:
```json
{
  "matchPercentage": 88,
  "matchingSkills": ["Java", "Spring Boot"],
  "missingSkills": ["Kubernetes"],
  "readinessLevel": "High"
}
```

---

### 3. 💬 Real-Time Chat (WebSocket)
- **User-to-Employer** direct messaging
- **WebSocket** technology for real-time communication
- **Message History** persisted in database
- **Read Status** tracking
- **Conversation** search and filtering

**Technology**: Spring WebSocket + StompJS

**Features**:
- Real-time notifications
- Message history retrieval
- Typing indicators (optional)
- User online status (optional)

**Frontend**: `/chat/:receiverId` (Chat interface)

---

### 4. 🤖 AI Chatbot Assistant
- **Job Queries**: Ask about available positions
- **Career Advice**: Get professional recommendations
- **Skill Suggestions**: Improve profile
- **Job Recommendations**: AI-powered job matches
- **Context-Aware**: Uses job database for answers

**Capabilities**:
- Natural language Q&A
- Job database integration
- Personalized recommendations
- Career guidance

**Frontend**: `/tro-ly-ai` (AI Chatbot page)

---

## 📋 Database Schema

### cv_analysis_results
```sql
- id (PK)
- user_id (FK)
- file_name
- analysis_data (JSON)
- match_score
- created_at
```

### job_matching_results
```sql
- id (PK)
- cv_analysis_id (FK)
- job_id (FK)
- match_score
- matching_skills
- missing_skills
- recommendations
```

### chat_messages
```sql
- id (PK)
- sender_id (FK to users)
- receiver_id (FK to users)
- message (TEXT)
- is_read (Boolean)
- created_at
```

### chatbot_conversations
```sql
- id (PK)
- user_id (FK)
- user_message
- bot_response
- created_at
```

---

## 🔧 Technology Stack

### Backend
- **Framework**: Spring Boot 3.3.5
- **Architecture**: Microservices with Eureka
- **API**: RESTful + WebSocket (STOMP)
- **AI**: Google Gemini 2.5-Flash API
- **Database**: MySQL 8.0
- **File Processing**: Apache PDFBox, POI

### Frontend
- **Framework**: React 18.3.1
- **Language**: TypeScript
- **Build**: Vite
- **UI**: Ant Design 5.21
- **Real-time**: StompJS WebSocket
- **State**: Redux Toolkit
- **Routing**: React Router v6

### DevOps
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **Reverse Proxy**: Nginx

---

## 🚀 Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js 18+
- Java 21+
- MySQL 8.0+

### Installation

1. **Run Database**
```bash
docker-compose up mysql
```

2. **Run Database Migration**
```bash
mysql -h localhost -uroot -p123456 < migration-cv-chat-features.sql
```

3. **Set Environment Variables**
```bash
export GEMINI_API_KEY=your_gemini_api_key_here
```

4. **Start Backend Services**
```bash
docker-compose up discovery-server api-gateway profile-service job-service
```

5. **Start Frontend**
```bash
cd front-candicate
npm install
npm run dev
```

6. **Access Applications**
- Frontend Candidate: http://localhost:3000
- Frontend Employer: http://localhost:3001
- API Gateway: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui.html

---

## 📚 API Documentation

### CV Analysis
```
POST /api/cv-analysis/upload
Content-Type: multipart/form-data
Body: { file: <pdf/doc file> }

POST /api/cv-analysis/analyze
Content-Type: application/json
Body: { "cvText": "..." }

POST /api/cv-analysis/match-job
Content-Type: application/json
Body: {
  "cvText": "...",
  "jobDescription": "..."
}
```

### Chatbot
```
POST /api/chatbot/ask
Content-Type: application/json
Body: {
  "question": "...",
  "jobContext": "..."
}

POST /api/chatbot/recommendations
Content-Type: application/json
Body: {
  "userProfile": "...",
  "availableJobs": "..."
}
```

### Chat History
```
GET /api/chat/history/{userId}/{otherUserId}
Response: [ ChatMessage[] ]
```

### WebSocket
```
URL: ws://localhost:8080/ws/chat
Subscribe: /user/{userId}/queue/messages
Publish: /app/chat/send
```

---

## 🧪 Testing

### Test CV Analysis
```bash
curl -X POST http://localhost:8080/api/cv-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{"cvText": "..."}'
```

### Test WebSocket
```javascript
const client = new StompJs.Client({
  brokerURL: 'ws://localhost:8080/ws/chat'
});
client.connect({}, () => {
  console.log('Connected!');
});
```

---

## 🔐 Security

- ✅ API key management via environment variables
- ✅ WebSocket authentication with JWT
- ✅ File upload validation
- ✅ Rate limiting on Gemini API
- ✅ CORS configuration
- ✅ SQL injection prevention with JPA
- ✅ Input validation on all endpoints

---

## 📊 Monitoring

### Logs
```bash
# View service logs
docker-compose logs -f api-gateway
docker-compose logs -f profile-service
docker-compose logs -f job-service
```

### Health Checks
- API Gateway: `http://localhost:8080/actuator/health`
- Discovery Server: `http://localhost:8761`

---

## 🚨 Troubleshooting

### WebSocket Connection Failed
- Check CORS settings in WebSocketConfig
- Verify connection URL: `ws://localhost:8080/ws/chat`
- Ensure api-gateway service is running

### Gemini API Errors
- Verify API key in environment variables
- Check API quota usage
- Verify internet connection

### File Upload Issues
- Check file size (max 10MB)
- Verify file type (PDF, DOC, DOCX)
- Check upload directory permissions

---

## 📞 Support

For issues or questions:
1. Check IMPLEMENTATION-GUIDE.md
2. Review API-TEST-EXAMPLES.rest
3. Check application logs
4. Verify all services are running

---

## 📄 License

Project licensed under MIT License

---

## 👥 Contributors

- Full Stack Development Team
- AI Integration: Google Gemini API
- WebSocket: Spring Framework

---

## 🔄 Version History

- **v2.0** - Added CV Analysis, Chat, and AI Chatbot features
- **v1.0** - Initial job portal release

---

**Last Updated**: 2026-05-09
