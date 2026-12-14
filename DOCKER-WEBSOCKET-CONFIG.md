# docker-compose additions for WebSocket support

# Add to existing api-gateway service in docker-compose.yml:

api-gateway:
  build:
    context: ./server/api-gateway
    dockerfile: Dockerfile
  container_name: api-gateway
  restart: unless-stopped
  ports:
    - "8080:8080"
  environment:
    - SPRING_PROFILES_ACTIVE=docker
    - SPRING_DATASOURCE_URL=jdbc:mysql://mysql:3306/recruitment_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
    - SPRING_DATASOURCE_USERNAME=root
    - SPRING_DATASOURCE_PASSWORD=123456
    - EUREKA_CLIENT_SERVICEURL_DEFAULTZONE=http://discovery-server:8761/eureka
    - GEMINI_API_KEY=${GEMINI_API_KEY}  # Set via environment variable
    - WEBSOCKET_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
  networks:
    - recruitment-network
  depends_on:
    - mysql
    - discovery-server
  healthcheck:
    test: ["CMD", "curl", "-f", "http://localhost:8080/actuator/health"]
    interval: 15s
    timeout: 10s
    retries: 5
    start_period: 40s

# WebSocket configuration in application.yml:

spring:
  application:
    name: api-gateway
  
  # WebSocket configuration
  websocket:
    allowed-origins:
      - "http://localhost:3000"
      - "http://localhost:3001"
      - "http://app.local:3000"
      - "http://app.local:3001"
  
  # MessageBroker configuration
  messaging:
    stomp:
      broker-relay:
        enabled: false  # Use simple message broker instead
      
# Nginx configuration for WebSocket proxy (if using Nginx):

location /ws/chat {
    proxy_pass http://api-gateway:8080/ws/chat;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_read_timeout 86400;
}
