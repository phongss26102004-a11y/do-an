# 🏗️ Job Portal - System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            CLIENT LAYER                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│  Browser (React Frontend)                                                    │
│  ├── CV Analysis Page (/phan-tich-cv)                                       │
│  ├── Chat Interface (/chat/:userId)                                         │
│  ├── AI Chatbot (/tro-ly-ai)                                                │
│  └── Job Portal (/viec-lam)                                                 │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                    (HTTP/WebSocket via Nginx/Vite)
                                    │
┌─────────────────────────────────────────────────────────────────────────────┐
│                      API GATEWAY LAYER (Port 8080)                          │
├─────────────────────────────────────────────────────────────────────────────┤
│  Spring Cloud Gateway                                                        │
│  ├── REST Endpoints (/api/*)                                                │
│  ├── WebSocket Endpoint (/ws/chat)                                          │
│  ├── Service Discovery (Eureka client)                                      │
│  └── Load Balancer                                                          │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                  (Service-to-Service Communication)
                                    │
        ┌───────────────────────────┼───────────────────────────┐
        │                           │                           │
┌───────▼──────────────┐  ┌─────────▼──────────┐  ┌────────────▼────────┐
│  PROFILE-SERVICE     │  │   JOB-SERVICE      │  │ IDENTITY-SERVICE    │
│  (Port 8082)         │  │   (Port 8083)      │  │  (Port 8081)        │
├──────────────────────┤  ├────────────────────┤  ├─────────────────────┤
│ Controllers:         │  │ Controllers:       │  │ Controllers:        │
│ • CV Analysis        │  │ • Chatbot          │  │ • Authentication    │
│ • Profile Mgmt       │  │ • Job Posting      │  │ • User Management   │
│ • Resume Upload      │  │ • Job Search       │  │                     │
│                      │  │                    │  │                     │
│ Services:           │  │ Services:          │  │                     │
│ • CVAnalysisService  │  │ • ChatbotService   │  │                     │
│                      │  │ • JobService       │  │                     │
│                      │  │                    │  │                     │
│ Repositories:       │  │ Repositories:      │  │                     │
│ • ProfileRepo        │  │ • JobRepo          │  │                     │
│ • CVAnalysisRepo     │  │                    │  │                     │
└──────────────────────┘  └────────────────────┘  └─────────────────────┘
        │                         │                         │
        └─────────────────────────┼─────────────────────────┘
                                  │
                    (JPA/Hibernate ORM)
                                  │
┌─────────────────────────────────▼─────────────────────────────────────────┐
│                       DATABASE LAYER (MySQL 8.0)                           │
├───────────────────────────────────────────────────────────────────────────┤
│ Tables:                                                                     │
│ ├── users                          ├── chat_messages                       │
│ ├── profiles                        ├── chatbot_conversations              │
│ ├── jobs                            ├── cv_analysis_results                │
│ ├── companies                       ├── job_matching_results               │
│ ├── applications                    └── user_activity_log                  │
│ └── chat_messages                                                           │
└───────────────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagrams

### 1️⃣ CV Analysis Flow

```
┌──────────────────┐
│  User Uploads CV │
└────────┬─────────┘
         │
         ▼
┌─────────────────────────────┐
│ Frontend:                   │
│ CVAnalysisPage.tsx          │
│ (handles file upload)       │
└────────┬────────────────────┘
         │ (multipart/form-data)
         ▼
┌─────────────────────────────┐
│ API Gateway                 │
│ /api/cv-analysis/upload     │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│ Profile Service             │
│ CVAnalysisController        │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│ CVAnalysisService           │
│ • extractTextFromCV()       │
│ • analyzeCVContent()        │
└────────┬────────────────────┘
         │ (REST API call)
         ▼
┌─────────────────────────────────────┐
│ Google Gemini 2.5-Flash API         │
│ • Parse CV                          │
│ • Extract skills                    │
│ • Analyze experience                │
└────────┬────────────────────────────┘
         │ (JSON response)
         ▼
┌──────────────────────────┐
│ Save to Database         │
│ cv_analysis_results      │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│ Return to Frontend       │
│ Display Results          │
└──────────────────────────┘
```

### 2️⃣ WebSocket Chat Flow

```
┌──────────────────────────────────────────────────────────────────┐
│ Frontend (React)                 Backend (Spring Boot)            │
└──────────────────────────────────────────────────────────────────┘

1. User opens chat
   │
   ▼
┌─────────────────────────┐
│ ChatPage.tsx            │
│ Initialize WebSocket    │ ─────────────────────────────────────┐
└─────────────────────────┘                                       │
                                                                   │
                                              2. ws://localhost:8080/ws/chat
                                                   │
                                                   ▼
                                          ┌─────────────────────┐
                                          │ WebSocketConfig     │
                                          │ registerEndpoints() │
                                          └──────────┬──────────┘
                                                     │
                                          3. STOMP Handshake
                                                     │
                                          ┌──────────▼──────────┐
                                          │ Connect Frame       │
                                          │ Subscribe to:       │
                                          │/user/{id}/queue/msg │
                                          └──────────┬──────────┘
                                                     │
   4. User sends message                            │
   │                                                 │
   ▼                                                 │
┌──────────────────────────┐                        │
│ Input: "Hello!"          │ ──────────────────────►│
└──────────────────────────┘                        │
   │                                                 │
   │          5. Send via /app/chat/send             │
   │                   │                            │
   │                   ▼                            │
   │         ┌──────────────────────────┐          │
   │         │ ChatController           │          │
   │         │ @MessageMapping()        │          │
   │         └────────┬─────────────────┘          │
   │                  │                            │
   │          6. Save to Database                   │
   │                  │                            │
   │                  ▼                            │
   │         ┌──────────────────────────┐          │
   │         │ ChatMessage Entity       │          │
   │         │ chatMessageRepository    │          │
   │         │ .save()                  │          │
   │         └────────┬─────────────────┘          │
   │                  │                            │
   │                  │7. Broadcast message        │
   │                  │   /topic/messages/{id}     │
   │                  │                            │
   │◄─────────────────┴───────────────────────────┘
   │
   ▼
┌──────────────────────────┐
│ Frontend receives:       │
│ {senderId, msg, time}    │
│ Add to chat history      │
│ Display in UI            │
└──────────────────────────┘
```

### 3️⃣ AI Chatbot Flow

```
┌─────────────────────────┐
│ User asks question      │
│ "What IT jobs exist?"   │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ ChatbotPage.tsx         │
│ handleSendMessage()     │
└────────┬────────────────┘
         │ (HTTP POST)
         ▼
┌─────────────────────────────────┐
│ API Gateway                     │
│ /api/chatbot/ask                │
└────────┬────────────────────────┘
         │
         ▼
┌─────────────────────────────────┐
│ Job Service                     │
│ ChatbotController               │
└────────┬────────────────────────┘
         │
         ▼
┌─────────────────────────────────┐
│ ChatbotService                  │
│ answerJobQuestion()             │
└────────┬────────────────────────┘
         │
         ├─ Query job database
         │  for context
         │
         ├─ Build prompt with:
         │  • Question
         │  • Job listings
         │  • Context
         │
         ▼
┌─────────────────────────────────────┐
│ Google Gemini API                   │
│ generateContent(prompt)             │
└────────┬────────────────────────────┘
         │ (AI response)
         ▼
┌──────────────────────────┐
│ Save conversation        │
│ chatbot_conversations    │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│ Return to Frontend       │
│ Display AI Answer        │
│ Add to chat history      │
└──────────────────────────┘
```

---

## Service Communication

### API Routes
```
Gateway (8080)
├── /api/cv-analysis/* ──────────► Profile Service (8082)
├── /api/chatbot/* ───────────────► Job Service (8083)
├── /api/chat/* ──────────────────► API Gateway (internal)
├── /api/job/* ───────────────────► Job Service (8083)
├── /api/company/* ───────────────► Company Service (8084)
└── /api/profile/* ───────────────► Profile Service (8082)
```

### WebSocket Route
```
Client ◄──► API Gateway (8080)
            │
            ├── /ws/chat (STOMP)
            │   ├── Subscribe: /user/{id}/queue/messages
            │   ├── Send: /app/chat/send
            │   └── Topic: /topic/messages/{id}
```

---

## Database Entity Relationships

```
┌──────────────┐
│    users     │
├──────────────┤
│ id (PK)      │
│ username     │
│ email        │
│ password     │
│ role         │
└──────────────┘
       │
       ├─────────────────────────┬─────────────────────────┐
       │                         │                         │
       ▼                         ▼                         ▼
┌──────────────────┐  ┌────────────────────┐  ┌─────────────────────┐
│ cv_analysis_     │  │ chat_messages      │  │ chatbot_            │
│ results          │  │                    │  │ conversations       │
├──────────────────┤  ├────────────────────┤  ├─────────────────────┤
│ id (PK)          │  │ id (PK)            │  │ id (PK)             │
│ user_id (FK)     │  │ sender_id (FK)     │  │ user_id (FK)        │
│ analysis_data    │  │ receiver_id (FK)   │  │ user_message        │
│ match_score      │  │ message            │  │ bot_response        │
│ created_at       │  │ is_read            │  │ created_at          │
└──────────────────┘  └────────────────────┘  └─────────────────────┘
       │
       ▼
┌──────────────────────┐
│ job_matching_        │
│ results              │
├──────────────────────┤
│ id (PK)              │
│ cv_analysis_id (FK)  │
│ job_id (FK)          │
│ match_score          │
│ matching_skills      │
│ recommendations      │
└──────────────────────┘
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Docker Host                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │            Docker Compose Network                           │  │
│  │            (recruitment-network)                            │  │
│  │                                                              │  │
│  │  ┌─────────────┐  ┌──────────────┐  ┌───────────────────┐  │  │
│  │  │   MySQL     │  │   Eureka     │  │   API Gateway     │  │  │
│  │  │   (3306)    │  │   (8761)     │  │   (8080)          │  │  │
│  │  └─────────────┘  └──────────────┘  │  • WebSocket      │  │  │
│  │                                      │  • REST Proxy     │  │  │
│  │  ┌─────────────────────────────────┴───────────────────┘  │  │
│  │  │                                                         │  │
│  │  │  ┌─────────────────┐  ┌──────────────────────────┐    │  │
│  │  │  │  Profile        │  │  Job Service            │    │  │
│  │  │  │  Service        │  │  • CV Analysis          │    │  │
│  │  │  │  (8082)         │  │  • Chatbot              │    │  │
│  │  │  │  • CV Analysis  │  │  (8083)                 │    │  │
│  │  │  │  • Profiles     │  │                         │    │  │
│  │  │  │  • Resume       │  └──────────────────────────┘    │  │
│  │  │  └─────────────────┘                                  │  │
│  │  │                                                         │  │
│  │  │  ┌──────────────────────┐                             │  │
│  │  │  │ Identity Service     │                             │  │
│  │  │  │ (8081)               │                             │  │
│  │  │  │ • Auth               │                             │  │
│  │  │  │ • JWT                │                             │  │
│  │  │  └──────────────────────┘                             │  │
│  │  │                                                         │  │
│  │  └─────────────────────────────────────────────────────┐  │  │
│  │                                                        │  │  │
│  │  All services connect to:                             │  │  │
│  │  • MySQL (data persistence)                           │  │  │
│  │  • Eureka (service discovery)                         │  │  │
│  │  • External: Gemini API                               │  │  │
│  └────────────────────────────────────────────────────────┘  │  │
│                                                                │  │
└────────────────────────────────────────────────────────────────┘  │
                    │
        ┌───────────┴───────────┐
        │                       │
    Port 3000               Port 3001
    (Nginx/Vite)          (Nginx/Vite)
    Front-Candidate       Front-Employer
```

---

## Technology Stack Details

```
FRONTEND
├── React 18.3.1
│   ├── TypeScript
│   ├── Redux Toolkit (State Management)
│   ├── React Router v6 (Routing)
│   ├── Axios (HTTP Client)
│   ├── React Query (Data Fetching)
│   ├── StompJS (WebSocket Client)
│   ├── Ant Design (UI Components)
│   ├── Vite (Build Tool)
│   └── Tailwind CSS (Styling)

BACKEND
├── Java 21
├── Spring Boot 3.3.5
│   ├── Spring Cloud Gateway
│   ├── Spring WebSocket
│   ├── Spring Data JPA
│   ├── Spring Security
│   ├── Eureka Client
│   ├── OpenFeign (Service-to-Service)
│   └── Lombok (Code Generation)
├── Google Gemini API
│   ├── CV Analysis
│   ├── Job Matching
│   ├── Chatbot Recommendations
│   └── Career Advice
├── Apache PDFBox (PDF Processing)
├── Apache POI (DOC Processing)
└── MySQL 8.0 (Database)

INFRASTRUCTURE
├── Docker & Docker Compose
├── Nginx (Reverse Proxy)
├── Git (Version Control)
└── Maven (Build Tool)
```

---

## Performance Considerations

```
API Response Times:
├── CV Analysis: 2-5s (Gemini API delay)
├── Job Matching: 1-3s
├── Chatbot Q&A: 3-7s
├── Chat Message: <100ms (WebSocket)
└── Job Search: <500ms

Database Indexes:
├── chat_messages (sender_id, receiver_id)
├── chatbot_conversations (user_id)
├── cv_analysis_results (user_id, created_at)
└── job_matching_results (job_id, match_score)

Caching Strategy:
├── Redis for session storage
├── Browser cache for static assets
├── DB connection pooling
└── API rate limiting (Gemini quota)
```

