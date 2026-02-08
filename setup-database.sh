#!/bin/bash

# Sweet Delights - SQL Server Setup Script for Linux/Mac
# Run this script to set up SQL Server database for the application

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
GRAY='\033[0;37m'
NC='\033[0m' # No Color

# Configuration
CONTAINER_NAME="sweetdelights-sqlserver"
SA_PASSWORD="YourStrong@Passw0rd"
DATABASE_NAME="sweetdelights"
PORT=1433

echo -e "\n${CYAN}╔══════════════════════════════════════════════════════════════╗${NC}"
echo -e "${CYAN}║        Sweet Delights - SQL Server Setup Script         ║${NC}"
echo -e "${CYAN}╚══════════════════════════════════════════════════════════════╝${NC}\n"

# Check if Docker is installed
echo -e "${YELLOW}Checking Docker installation...${NC}"
if ! command -v docker &> /dev/null; then
    echo -e "${RED}✗ Docker is not installed${NC}"
    echo -e "${YELLOW}Please install Docker from: https://www.docker.com/get-started${NC}"
    exit 1
fi

DOCKER_VERSION=$(docker --version)
echo -e "${GREEN}✓ Docker found: ${DOCKER_VERSION}${NC}"

# Check if Docker is running
echo -e "\n${YELLOW}Checking if Docker is running...${NC}"
if ! docker ps &> /dev/null; then
    echo -e "${RED}✗ Docker is not running${NC}"
    echo -e "${YELLOW}Please start Docker and try again${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Docker is running${NC}"

# Check if container already exists
echo -e "\n${YELLOW}Checking for existing SQL Server container...${NC}"
if docker ps -a --filter "name=${CONTAINER_NAME}" --format "{{.Names}}" | grep -q "^${CONTAINER_NAME}$"; then
    echo -e "${YELLOW}! Container '${CONTAINER_NAME}' already exists${NC}"
    read -p "Do you want to remove and recreate it? (y/n): " response
    
    if [[ "$response" =~ ^[Yy]$ ]]; then
        echo -e "${YELLOW}Removing existing container...${NC}"
        docker rm -f ${CONTAINER_NAME} > /dev/null 2>&1
        echo -e "${GREEN}✓ Container removed${NC}"
    else
        echo -e "\n${CYAN}Using existing container...${NC}"
        
        # Check if container is running
        if ! docker ps --filter "name=${CONTAINER_NAME}" --format "{{.Names}}" | grep -q "^${CONTAINER_NAME}$"; then
            echo -e "${YELLOW}Starting existing container...${NC}"
            docker start ${CONTAINER_NAME} > /dev/null 2>&1
            sleep 10
        fi
        
        # Skip to database creation
        skip_container=true
    fi
fi

# Create and start SQL Server container
if [ "${skip_container}" != "true" ]; then
    echo -e "\n${YELLOW}Creating SQL Server container...${NC}"
    echo -e "${GRAY}  - Image: mcr.microsoft.com/mssql/server:2022-latest${NC}"
    echo -e "${GRAY}  - Port: ${PORT}${NC}"
    echo -e "${GRAY}  - Container name: ${CONTAINER_NAME}${NC}"

    if docker run -e "ACCEPT_EULA=Y" \
                  -e "SA_PASSWORD=${SA_PASSWORD}" \
                  -p ${PORT}:1433 \
                  --name ${CONTAINER_NAME} \
                  -d mcr.microsoft.com/mssql/server:2022-latest > /dev/null 2>&1; then
        echo -e "${GREEN}✓ Container created successfully${NC}"
    else
        echo -e "${RED}✗ Failed to create container${NC}"
        exit 1
    fi

    # Wait for SQL Server to start
    echo -e "\n${YELLOW}Waiting for SQL Server to start...${NC}"
    echo -e "${GRAY}This may take 30-45 seconds...${NC}"
    
    for i in {1..45}; do
        echo -ne "${GRAY}Initializing... [$i/45]\r${NC}"
        sleep 1
    done
    echo -e "\n"
fi

# Create database
echo -e "${YELLOW}Creating database '${DATABASE_NAME}'...${NC}"

if docker exec ${CONTAINER_NAME} /opt/mssql-tools/bin/sqlcmd \
    -S localhost \
    -U sa \
    -P "${SA_PASSWORD}" \
    -Q "IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = '${DATABASE_NAME}') CREATE DATABASE ${DATABASE_NAME}" > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Database created/verified successfully${NC}"
else
    echo -e "${RED}✗ Failed to create database${NC}"
    exit 1
fi

# Verify database
echo -e "\n${YELLOW}Verifying database...${NC}"

if docker exec ${CONTAINER_NAME} /opt/mssql-tools/bin/sqlcmd \
    -S localhost \
    -U sa \
    -P "${SA_PASSWORD}" \
    -Q "SELECT name FROM sys.databases WHERE name = '${DATABASE_NAME}'" \
    -h -1 2>&1 | grep -q "${DATABASE_NAME}"; then
    echo -e "${GREEN}✓ Database verification successful${NC}"
else
    echo -e "${YELLOW}⚠ Database verification failed${NC}"
fi

# Display connection information
echo -e "\n${GREEN}╔══════════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║              Setup Completed Successfully! ✓             ║${NC}"
echo -e "${GREEN}╚══════════════════════════════════════════════════════════════╝${NC}\n"

echo -e "${CYAN}📊 Database Connection Information:${NC}"
echo -e "${GRAY}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "  Server:   localhost:${PORT}"
echo -e "  Database: ${DATABASE_NAME}"
echo -e "  Username: sa"
echo -e "  Password: ${SA_PASSWORD}"
echo -e "${GRAY}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}\n"

echo -e "${CYAN}🔗 JDBC Connection String:${NC}"
echo -e "jdbc:sqlserver://localhost:${PORT};databaseName=${DATABASE_NAME};encrypt=true;trustServerCertificate=true\n"

echo -e "${CYAN}📝 application.properties configuration:${NC}"
echo -e "${GRAY}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${YELLOW}spring.datasource.url=jdbc:sqlserver://localhost:${PORT};databaseName=${DATABASE_NAME};encrypt=true;trustServerCertificate=true${NC}"
echo -e "${YELLOW}spring.datasource.username=sa${NC}"
echo -e "${YELLOW}spring.datasource.password=${SA_PASSWORD}${NC}"
echo -e "${GRAY}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}\n"

echo -e "${CYAN}🛠️  Useful Docker Commands:${NC}"
echo -e "${GRAY}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "  Start:   docker start ${CONTAINER_NAME}"
echo -e "  Stop:    docker stop ${CONTAINER_NAME}"
echo -e "  Logs:    docker logs ${CONTAINER_NAME}"
echo -e "  Remove:  docker rm -f ${CONTAINER_NAME}"
echo -e "  Query:   docker exec -it ${CONTAINER_NAME} /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P ${SA_PASSWORD}"
echo -e "${GRAY}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}\n"

echo -e "${CYAN}📚 Next Steps:${NC}"
echo -e "  1. The database is ready to use!"
echo -e "  2. Navigate to backend directory: cd backend"
echo -e "  3. Build the project: mvn clean install"
echo -e "  4. Run the application: mvn spring-boot:run"
echo -e "  5. The app will create tables and insert sample data automatically\n"

echo -e "${GREEN}✨ Your SQL Server database is ready for Sweet Delights! ✨${NC}\n"

# Ask if user wants to test connection
read -p "Would you like to test the database connection now? (y/n): " test_conn

if [[ "$test_conn" =~ ^[Yy]$ ]]; then
    echo -e "\n${YELLOW}Testing connection...${NC}\n"
    
    docker exec ${CONTAINER_NAME} /opt/mssql-tools/bin/sqlcmd \
        -S localhost \
        -U sa \
        -P "${SA_PASSWORD}" \
        -d ${DATABASE_NAME} \
        -Q "SELECT @@VERSION AS 'SQL Server Version'"
    
    if [ $? -eq 0 ]; then
        echo -e "\n${GREEN}✓ Connection test successful!${NC}\n"
    else
        echo -e "\n${RED}✗ Connection test failed${NC}\n"
    fi
fi
