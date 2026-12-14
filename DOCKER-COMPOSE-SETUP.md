# 🐳 Docker Compose Integration Guide

## Overview

This guide covers complete Docker Compose setup for the Job Portal with all new features:
- ✅ CV Analysis with Gemini API
- ✅ WebSocket Chat (Real-time messaging)
- ✅ AI Chatbot for job recommendations
- ✅ Microservices architecture with Eureka discovery

---

## Prerequisites

- Docker 20.10+ ([Download](https://www.docker.com/products/docker-desktop))
- Docker Compose 2.0+ (usually included with Docker Desktop)
- 4GB+ RAM available
- Ports 3306, 5173, 5174, 8080-8085, 8761 available

---

## Quick Start (5 minutes)

### 1. Clone and Setup

```bash
# Clone repository
git clone <your-repo-url>
cd DoAn

# Copy environment file
cp .env.example .env

# Edit .env if needed (especially GEMINI_API_KEY)
# GEMINI_API_KEY=your_gemini_api_key_here
```

### 2. Start Docker Compose

```bash
# Start all services (will download images on first run)
docker-compose up -d

# Wait 2-3 minutes for services to be healthy
docker-compose ps

# Check logs if services aren't healthy
docker-compose logs -f api-gateway
```

### 3. Verify Services

```bash
# Check if all containers are running
docker-compose ps

# Expected output:
# NAME                      STATUS
# mysql                     Up (healthy)
# discovery-server          Up (healthy)
# api-gateway               Up (healthy)
# identity-service          Up (healthy)
# company-service           Up (healthy)
# job-service               Up (healthy)
# profile-service           Up (healthy)
# recruitment-details       Up (healthy)
# front-candicate           Up
# front-employer            Up
```

### 4. Access Applications

| Application | URL |
|------------|-----|
| Candidate Frontend | http://localhost:5173 |
| Employer Frontend | http://localhost:5174 |
| API Gateway | http://localhost:8080 |
| Swagger UI | http://localhost:8080/swagger-ui.html |
| Discovery Server | http://localhost:8761 |
| MySQL | localhost:3306 (user: root, pass: 123456) |

---

## Service Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Docker Network                          │
│            (recruitment-network bridge)                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐        ┌─────────────────┐              │
│  │   MySQL 8.0  │        │  Eureka Server  │              │
│  │   (3306)     │        │    (8761)       │              │
│  └──────────────┘        └─────────────────┘              │
│       │                         │                          │
│       └────────────┬────────────┘                          │
│                    │                                       │
│  ┌─────────────────▼────────────────────┐                │
│  │      API Gateway (8080)              │                │
│  │  • WebSocket /ws/chat                │                │
│  │  • REST /api/*                       │                │
│  └─────────────────┬────────────────────┘                │
│                    │                                       │
│      ┌─────────────┼─────────────┬──────────────┐        │
│      │             │             │              │        │
│  ┌───▼───┐   ┌────▼────┐   ┌──▼─────┐  ┌─────▼────┐   │
│  │ Job   │   │ Profile │   │Company │  │ Identity │   │
│  │Service│   │ Service │   │Service │  │ Service  │   │
│  │(8083) │   │ (8084)  │   │(8082)  │  │ (8081)   │   │
│  └───────┘   └─────────┘   └────────┘  └──────────┘   │
│                                                         │
└─────────────────────────────────────────────────────────┘
         │
    ┌────┴────┐
    │          │
Frontend    Frontend
Candidate   Employer
(5173)      (5174)
```

---

## Environment Variables

Key variables in `docker-compose.yml`:

```yaml
# Gemini API Key (required for CV Analysis & Chatbot)
GEMINI_API_KEY: ${GEMINI_API_KEY}

# Database Configuration
SPRING_DATASOURCE_URL: jdbc:mysql://mysql:3306/recruitment_db
SPRING_DATASOURCE_USERNAME: root
SPRING_DATASOURCE_PASSWORD: 123456

# Service Discovery
EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://discovery-server:8761/eureka

# WebSocket CORS (update if frontend URL changes)
WEBSOCKET_ALLOWED_ORIGINS: http://localhost:3000,http://localhost:3001,http://localhost:5173,http://localhost:5174

# File Upload
FILE_UPLOAD_DIRECTORY: /uploads/cv
```

---

## Database Initialization

Migrations run automatically on container startup:

1. **1-init-db.sql** - Creates initial database schema
2. **2-migration-cv-chat-features.sql** - Creates new tables:
   - `cv_analysis_results`
   - `job_matching_results`
   - `chat_messages`
   - `chatbot_conversations`
   - `user_activity_log`

To manually run migrations:

```bash
# Connect to MySQL container
docker-compose exec mysql mysql -uroot -p123456

# Inside MySQL:
source /docker-entrypoint-initdb.d/1-init-db.sql;
source /docker-entrypoint-initdb.d/2-migration-cv-chat-features.sql;
```

---

## Common Commands

### Starting & Stopping

```bash
# Start all services in background
docker-compose up -d

# Start services with logs
docker-compose up

# Stop all services
docker-compose down

# Stop and remove volumes (WARNING: deletes data)
docker-compose down -v

# Restart specific service
docker-compose restart api-gateway
```

### Viewing Logs

```bash
# View logs from all services
docker-compose logs

# View logs from specific service
docker-compose logs -f api-gateway

# View last 100 lines
docker-compose logs --tail 100

# Follow logs in real-time (Ctrl+C to exit)
docker-compose logs -f
```

### Executing Commands

```bash
# Run command in running container
docker-compose exec api-gateway bash

# Run MySQL command
docker-compose exec mysql mysql -uroot -p123456 -e "SHOW TABLES;"

# Check service health
docker-compose exec api-gateway curl http://localhost:8080/actuator/health
```

### Rebuilding Images

```bash
# Rebuild images (after code changes)
docker-compose build

# Rebuild and restart services
docker-compose up -d --build

# Rebuild specific service
docker-compose build profile-service
```

---

## Testing Features

### Test CV Analysis

```bash
curl -X POST http://localhost:8080/api/cv-analysis/analyze \
  -H "Content-Type: application/json" \
  -d '{"cvText": "Senior Java Developer with 10 years experience"}'
```

### Test Chatbot

```bash
curl -X POST http://localhost:8080/api/chatbot/ask \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What IT jobs are available?",
    "jobContext": "Available positions: Java Dev, React Dev, DevOps Engineer"
  }'
```

### Test WebSocket Chat

```bash
# Using wscat (npm install -g wscat)
wscat -c ws://localhost:8080/ws/chat

# Subscribe to messages
SUBSCRIBE
id:1
destination:/user/1/queue/messages

# Send message
SEND
destination:/app/chat/send
content-length:100

{"senderId": 1, "receiverId": 2, "message": "Hello!"}
```

---

## Health Checks

Services include health checks:

```bash
# Check all service health
docker-compose ps

# Manual health check
curl http://localhost:8080/actuator/health
curl http://localhost:8761
curl http://localhost:3306 -v  # MySQL
```

---

## Troubleshooting

### Services Won't Start

```bash
# Check error logs
docker-compose logs api-gateway

# Common issues:
# 1. Port already in use
netstat -tulpn | grep :8080

# 2. Insufficient resources
# → Close other applications, increase Docker memory limit

# 3. Network issues
docker network inspect recruitment-network
```

### Database Connection Failed

```bash
# Check MySQL is running
docker-compose ps mysql

# Verify MySQL is healthy
docker-compose exec mysql mysqladmin ping -uroot -p123456

# Check connectivity from app container
docker-compose exec api-gateway curl mysql:3306
```

### WebSocket Connection Failed

```bash
# Check API Gateway logs
docker-compose logs -f api-gateway

# Verify WebSocket endpoint
curl http://localhost:8080/ws/chat

# Check CORS origins in docker-compose.yml
```

### Gemini API Errors

```bash
# Verify API key is set
docker-compose exec api-gateway env | grep GEMINI

# Test API key
curl -X POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=YOUR_KEY \
  -H "Content-Type: application/json" \
  -d '{"contents": [{"parts": [{"text": "Test"}]}]}'
```

### Frontend Can't Connect to API

```bash
# Check API Gateway is accessible
curl http://localhost:8080/actuator/health

# Check CORS configuration
# Frontend should be able to access http://localhost:8080

# If using different ports, update WEBSOCKET_ALLOWED_ORIGINS in docker-compose.yml
```

---

## Performance Tuning

### Database Performance

```bash
# MySQL memory optimization in docker-compose.yml:
environment:
  MYSQL_MAX_CONNECTIONS: 1000
  MYSQL_INNODB_BUFFER_POOL_SIZE: 1G
```

### Java Service Memory

```bash
# Increase JVM heap for services
environment:
  JAVA_OPTS: "-Xms512m -Xmx2g"
```

### CPU Limits

```yaml
# Add resource limits
cpu_limit: '2'
memory_limit: '2g'
```

---

## Monitoring

### View Real-time Stats

```bash
# CPU, memory, network usage
docker stats

# Specific container
docker stats api-gateway
```

### Check Container Resources

```bash
docker-compose ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
```

---

## Volume Management

### CV Uploads Volume

```bash
# List volumes
docker volume ls

# View volume details
docker volume inspect doAn_cv_uploads

# Backup volume
docker run --rm -v doAn_cv_uploads:/data -v $(pwd):/backup \
  busybox tar czf /backup/cv_uploads_backup.tar.gz /data

# Restore volume
docker run --rm -v doAn_cv_uploads:/data -v $(pwd):/backup \
  busybox tar xzf /backup/cv_uploads_backup.tar.gz -C /data
```

---

## Production Deployment

### Pre-Production Checklist

```bash
# 1. Update environment variables in .env
GEMINI_API_KEY=<production-key>
JWT_SECRET=<strong-secret>
WEBSOCKET_ALLOWED_ORIGINS=https://yourdomain.com

# 2. Enable SSL/TLS
# Update nginx.conf in both frontends

# 3. Set up logging
# Configure ELK stack or similar

# 4. Set resource limits
# Update docker-compose.yml with CPU/memory limits

# 5. Enable backup strategy
# Add volume backups to cron

# 6. Security scanning
docker scan api-gateway:latest
```

### Production Commands

```bash
# Deploy with restart policy
docker-compose -f docker-compose.prod.yml up -d

# Monitor services
watch docker-compose ps

# View logs
docker-compose logs -f --tail 50

# Update services
docker-compose pull
docker-compose up -d
```

---

## Cleanup

### Remove All Containers & Volumes

```bash
# Stop and remove containers, networks, and volumes (DATA LOSS!)
docker-compose down -v

# Just remove containers
docker-compose down

# Remove unused images
docker image prune -a

# Clean up everything (all stopped containers, unused images, networks)
docker system prune -a --volumes
```

---

## Reference

### Docker Compose File Locations
- Main config: `docker-compose.yml`
- Environment: `.env`
- Database init: `init-db.sql`
- Migrations: `migration-cv-chat-features.sql`

### Service Port Mapping
| Service | Internal | External | Purpose |
|---------|----------|----------|---------|
| MySQL | 3306 | 3306 | Database |
| Eureka | 8761 | 8761 | Service Discovery |
| API Gateway | 8080 | 8080 | Main API |
| Identity | 8081 | 8081 | Authentication |
| Company | 8082 | 8082 | Company Management |
| Job | 8083 | 8083 | Jobs + Chatbot |
| Profile | 8084 | 8084 | Profiles + CV Analysis |
| Recruitment | 8085 | 8085 | Recruitment Details |

### Useful Links
- Docker Compose Docs: https://docs.docker.com/compose/
- Spring Boot Docker: https://spring.io/guides/gs/spring-boot-docker/
- WebSocket Guide: https://docs.spring.io/spring-framework/docs/current/reference/html/web-reactive.html#rsocket

