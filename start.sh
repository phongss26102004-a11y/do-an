#!/bin/bash

# ============================================================================
# Job Portal - Docker Compose Startup Script
# Usage: ./start.sh [options]
# ============================================================================

set -e

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="job-portal"
COMPOSE_FILE="docker-compose.yml"
ENV_FILE=".env"

# ============================================================================
# Functions
# ============================================================================

print_header() {
    echo -e "${BLUE}============================================================================${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}============================================================================${NC}"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

check_prerequisites() {
    print_header "Checking Prerequisites"
    
    # Check Docker
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    print_success "Docker is installed"
    
    # Check Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    print_success "Docker Compose is installed"
    
    # Check .env file
    if [ ! -f "$ENV_FILE" ]; then
        print_warning ".env file not found. Creating from .env.example"
        if [ -f ".env.example" ]; then
            cp .env.example .env
            print_success "Created .env file"
        else
            print_error ".env.example not found"
            exit 1
        fi
    fi
    print_success ".env file exists"
    
    # Check Docker daemon
    if ! docker ps &> /dev/null; then
        print_error "Docker daemon is not running. Please start Docker."
        exit 1
    fi
    print_success "Docker daemon is running"
    
    echo ""
}

check_ports() {
    print_header "Checking Available Ports"
    
    local ports=(3306 5173 5174 8080 8081 8082 8083 8084 8085 8761)
    local all_available=true
    
    for port in "${ports[@]}"; do
        if netstat -tuln 2>/dev/null | grep -q ":$port "; then
            print_warning "Port $port is already in use"
            all_available=false
        else
            print_success "Port $port is available"
        fi
    done
    
    if [ "$all_available" = false ]; then
        print_warning "Some ports are in use. Services may fail to start."
        read -p "Continue anyway? (y/n) " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            exit 1
        fi
    fi
    
    echo ""
}

pull_images() {
    print_header "Pulling Docker Images"
    docker-compose pull
    echo ""
}

build_images() {
    print_header "Building Docker Images"
    docker-compose build
    echo ""
}

start_services() {
    print_header "Starting Docker Services"
    docker-compose up -d
    
    print_success "Services started"
    echo ""
    
    # Wait for services to be healthy
    print_header "Waiting for Services to be Healthy"
    
    local max_attempts=60
    local attempt=1
    
    while [ $attempt -le $max_attempts ]; do
        clear_last_line
        echo -n "Attempt $attempt/$max_attempts: Checking service health..."
        
        if docker-compose ps | grep -q "Up.*healthy" && docker-compose exec -T api-gateway curl -s http://localhost:8080/actuator/health > /dev/null 2>&1; then
            print_success "Services are healthy!"
            echo ""
            break
        fi
        
        sleep 2
        attempt=$((attempt + 1))
    done
    
    if [ $attempt -gt $max_attempts ]; then
        print_warning "Services did not become healthy within timeout. Check logs with: docker-compose logs -f"
    fi
    
    echo ""
}

show_status() {
    print_header "Service Status"
    docker-compose ps
    echo ""
}

show_endpoints() {
    print_header "Available Endpoints"
    
    cat << EOF
Frontend Applications:
  Candidate Portal: ${BLUE}http://localhost:5173${NC}
  Employer Portal:  ${BLUE}http://localhost:5174${NC}

Backend Services:
  API Gateway:      ${BLUE}http://localhost:8080${NC}
  Swagger UI:       ${BLUE}http://localhost:8080/swagger-ui.html${NC}
  Discovery Server: ${BLUE}http://localhost:8761${NC}

Backend Service Ports:
  Identity Service: ${BLUE}http://localhost:8081${NC}
  Company Service:  ${BLUE}http://localhost:8082${NC}
  Job Service:      ${BLUE}http://localhost:8083${NC}
  Profile Service:  ${BLUE}http://localhost:8084${NC}
  Recruitment:      ${BLUE}http://localhost:8085${NC}

Database:
  MySQL: ${BLUE}localhost:3306${NC}
  User:  ${BLUE}root${NC}
  Pass:  ${BLUE}123456${NC}

WebSocket Endpoint:
  Chat: ${BLUE}ws://localhost:8080/ws/chat${NC}

New Features:
  CV Analysis:   ${BLUE}/phan-tich-cv${NC}
  AI Chatbot:    ${BLUE}/tro-ly-ai${NC}
  Chat:          ${BLUE}/chat/:receiverId${NC}

EOF
}

show_logs() {
    print_header "Service Logs"
    echo "Following logs for all services. Press Ctrl+C to exit."
    docker-compose logs -f
}

show_help() {
    cat << EOF
${BLUE}Job Portal - Docker Compose Manager${NC}

${YELLOW}Usage:${NC}
  ./start.sh [COMMAND] [OPTIONS]

${YELLOW}Commands:${NC}
  start               Start all services (default)
  stop                Stop all services
  restart             Restart all services
  rebuild             Rebuild and start services
  status              Show service status
  logs                Show service logs
  logs <service>      Show logs for specific service
  down                Stop and remove containers
  clean               Remove containers, volumes, and images
  shell <service>     Open shell in service container
  db                  Connect to MySQL database
  help                Show this help message

${YELLOW}Examples:${NC}
  ./start.sh                      # Start all services
  ./start.sh logs                 # Show all logs
  ./start.sh logs api-gateway     # Show API Gateway logs
  ./start.sh shell api-gateway    # Open shell in API Gateway
  ./start.sh stop                 # Stop all services
  ./start.sh down                 # Stop and remove containers

${YELLOW}Options:${NC}
  --no-pull           Don't pull latest images
  --no-build          Don't rebuild images
  --debug             Show debug output

EOF
}

clear_last_line() {
    echo -ne '\033[1A\033[K'
}

# ============================================================================
# Main Script
# ============================================================================

# Parse arguments
COMMAND="${1:-start}"
OPTION="${2:-}"

case "$COMMAND" in
    start)
        check_prerequisites
        check_ports
        if [[ "$OPTION" != "--no-pull" ]]; then
            pull_images
        fi
        start_services
        show_status
        show_endpoints
        print_success "All services are running! 🎉"
        ;;
    
    stop)
        print_header "Stopping Docker Services"
        docker-compose stop
        print_success "Services stopped"
        ;;
    
    restart)
        print_header "Restarting Docker Services"
        docker-compose restart
        print_success "Services restarted"
        show_status
        ;;
    
    rebuild)
        check_prerequisites
        build_images
        start_services
        show_status
        show_endpoints
        print_success "Services rebuilt and started! 🎉"
        ;;
    
    status)
        show_status
        ;;
    
    logs)
        if [ -z "$OPTION" ]; then
            show_logs
        else
            print_header "Logs for $OPTION"
            docker-compose logs -f "$OPTION"
        fi
        ;;
    
    down)
        print_header "Stopping and Removing Containers"
        read -p "This will remove all containers. Continue? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            docker-compose down
            print_success "Containers removed"
        fi
        ;;
    
    clean)
        print_header "Cleaning Up (Removing Containers, Volumes, Images)"
        read -p "⚠️  This will delete all data in volumes! Continue? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            docker-compose down -v
            docker rmi $(docker-compose config --services | xargs -I {} sh -c "docker images | grep {} | awk '{print \$3}'") 2>/dev/null || true
            print_success "Cleanup complete"
        fi
        ;;
    
    shell)
        if [ -z "$OPTION" ]; then
            print_error "Please specify a service: ./start.sh shell <service>"
            echo "Available services:"
            docker-compose config --services | sed 's/^/  /'
        else
            docker-compose exec "$OPTION" bash
        fi
        ;;
    
    db)
        print_header "Connecting to MySQL Database"
        docker-compose exec mysql mysql -uroot -p123456 recruitment_db
        ;;
    
    help|--help|-h)
        show_help
        ;;
    
    *)
        print_error "Unknown command: $COMMAND"
        echo ""
        show_help
        exit 1
        ;;
esac

exit 0
