# Sweet Delights - SQL Server Setup Script
# Run this script to set up SQL Server database for the application

Write-Host "`n╔══════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║        Sweet Delights - SQL Server Setup Script         ║" -ForegroundColor Cyan
Write-Host "╚══════════════════════════════════════════════════════════════╝`n" -ForegroundColor Cyan

# Configuration
$CONTAINER_NAME = "sweetdelights-sqlserver"
$SA_PASSWORD = "YourStrong@Passw0rd"
$DATABASE_NAME = "sweetdelights"
$PORT = 1433

# Check if Docker is installed
Write-Host "Checking Docker installation..." -ForegroundColor Yellow
try {
    $dockerVersion = docker --version
    Write-Host "✓ Docker found: $dockerVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Docker is not installed or not in PATH" -ForegroundColor Red
    Write-Host "`nPlease install Docker Desktop from: https://www.docker.com/products/docker-desktop" -ForegroundColor Yellow
    exit 1
}

# Check if Docker is running
Write-Host "`nChecking if Docker is running..." -ForegroundColor Yellow
try {
    docker ps | Out-Null
    Write-Host "✓ Docker is running" -ForegroundColor Green
} catch {
    Write-Host "✗ Docker is not running" -ForegroundColor Red
    Write-Host "Please start Docker Desktop and try again" -ForegroundColor Yellow
    exit 1
}

# Check if container already exists
Write-Host "`nChecking for existing SQL Server container..." -ForegroundColor Yellow
$existingContainer = docker ps -a --filter "name=$CONTAINER_NAME" --format "{{.Names}}"

if ($existingContainer -eq $CONTAINER_NAME) {
    Write-Host "! Container '$CONTAINER_NAME' already exists" -ForegroundColor Yellow
    $response = Read-Host "Do you want to remove and recreate it? (y/n)"
    
    if ($response -eq 'y' -or $response -eq 'Y') {
        Write-Host "Removing existing container..." -ForegroundColor Yellow
        docker rm -f $CONTAINER_NAME | Out-Null
        Write-Host "✓ Container removed" -ForegroundColor Green
    } else {
        Write-Host "`nUsing existing container..." -ForegroundColor Cyan
        
        # Check if container is running
        $running = docker ps --filter "name=$CONTAINER_NAME" --format "{{.Names}}"
        if ($running -ne $CONTAINER_NAME) {
            Write-Host "Starting existing container..." -ForegroundColor Yellow
            docker start $CONTAINER_NAME | Out-Null
            Start-Sleep -Seconds 10
        }
        
        # Skip to database creation
        goto DatabaseSetup
    }
}

# Create and start SQL Server container
Write-Host "`nCreating SQL Server container..." -ForegroundColor Yellow
Write-Host "  - Image: mcr.microsoft.com/mssql/server:2022-latest" -ForegroundColor Gray
Write-Host "  - Port: $PORT" -ForegroundColor Gray
Write-Host "  - Container name: $CONTAINER_NAME" -ForegroundColor Gray

try {
    docker run -e "ACCEPT_EULA=Y" `
               -e "SA_PASSWORD=$SA_PASSWORD" `
               -p "${PORT}:1433" `
               --name $CONTAINER_NAME `
               -d mcr.microsoft.com/mssql/server:2022-latest | Out-Null
    
    Write-Host "✓ Container created successfully" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to create container" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

# Wait for SQL Server to start
Write-Host "`nWaiting for SQL Server to start..." -ForegroundColor Yellow
Write-Host "This may take 30-45 seconds..." -ForegroundColor Gray

for ($i = 1; $i -le 45; $i++) {
    Write-Progress -Activity "Starting SQL Server" -Status "Initializing..." -PercentComplete (($i / 45) * 100)
    Start-Sleep -Seconds 1
}
Write-Progress -Activity "Starting SQL Server" -Completed

:DatabaseSetup

# Create database
Write-Host "`nCreating database '$DATABASE_NAME'..." -ForegroundColor Yellow

try {
    $result = docker exec $CONTAINER_NAME /opt/mssql-tools/bin/sqlcmd `
        -S localhost `
        -U sa `
        -P $SA_PASSWORD `
        -Q "IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = '$DATABASE_NAME') CREATE DATABASE $DATABASE_NAME"
    
    Write-Host "✓ Database created/verified successfully" -ForegroundColor Green
} catch {
    Write-Host "✗ Failed to create database" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

# Verify database
Write-Host "`nVerifying database..." -ForegroundColor Yellow

try {
    $dbCheck = docker exec $CONTAINER_NAME /opt/mssql-tools/bin/sqlcmd `
        -S localhost `
        -U sa `
        -P $SA_PASSWORD `
        -Q "SELECT name FROM sys.databases WHERE name = '$DATABASE_NAME'" `
        -h -1
    
    if ($dbCheck -match $DATABASE_NAME) {
        Write-Host "✓ Database verification successful" -ForegroundColor Green
    } else {
        Write-Host "⚠ Database verification failed" -ForegroundColor Yellow
    }
} catch {
    Write-Host "⚠ Could not verify database" -ForegroundColor Yellow
}

# Display connection information
Write-Host "`n╔══════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║              Setup Completed Successfully! ✓             ║" -ForegroundColor Green
Write-Host "╚══════════════════════════════════════════════════════════════╝`n" -ForegroundColor Green

Write-Host "📊 Database Connection Information:" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "  Server:   " -NoNewline; Write-Host "localhost:$PORT" -ForegroundColor White
Write-Host "  Database: " -NoNewline; Write-Host "$DATABASE_NAME" -ForegroundColor White
Write-Host "  Username: " -NoNewline; Write-Host "sa" -ForegroundColor White
Write-Host "  Password: " -NoNewline; Write-Host "$SA_PASSWORD" -ForegroundColor White
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`n" -ForegroundColor Gray

Write-Host "🔗 JDBC Connection String:" -ForegroundColor Cyan
Write-Host "jdbc:sqlserver://localhost:$PORT;databaseName=$DATABASE_NAME;encrypt=true;trustServerCertificate=true`n" -ForegroundColor White

Write-Host "📝 application.properties configuration:" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "spring.datasource.url=jdbc:sqlserver://localhost:$PORT;databaseName=$DATABASE_NAME;encrypt=true;trustServerCertificate=true" -ForegroundColor Yellow
Write-Host "spring.datasource.username=sa" -ForegroundColor Yellow
Write-Host "spring.datasource.password=$SA_PASSWORD" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`n" -ForegroundColor Gray

Write-Host "🛠️  Useful Docker Commands:" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "  Start:   docker start $CONTAINER_NAME" -ForegroundColor White
Write-Host "  Stop:    docker stop $CONTAINER_NAME" -ForegroundColor White
Write-Host "  Logs:    docker logs $CONTAINER_NAME" -ForegroundColor White
Write-Host "  Remove:  docker rm -f $CONTAINER_NAME" -ForegroundColor White
Write-Host "  Query:   docker exec -it $CONTAINER_NAME /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P $SA_PASSWORD" -ForegroundColor White
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`n" -ForegroundColor Gray

Write-Host "📚 Next Steps:" -ForegroundColor Cyan
Write-Host "  1. The database is ready to use!" -ForegroundColor White
Write-Host "  2. Navigate to backend directory: cd backend" -ForegroundColor White
Write-Host "  3. Build the project: mvn clean install" -ForegroundColor White
Write-Host "  4. Run the application: mvn spring-boot:run" -ForegroundColor White
Write-Host "  5. The app will create tables and insert sample data automatically`n" -ForegroundColor White

Write-Host "✨ Your SQL Server database is ready for Sweet Delights! ✨`n" -ForegroundColor Green

# Ask if user wants to test connection
$testConn = Read-Host "Would you like to test the database connection now? (y/n)"

if ($testConn -eq 'y' -or $testConn -eq 'Y') {
    Write-Host "`nTesting connection..." -ForegroundColor Yellow
    
    try {
        docker exec $CONTAINER_NAME /opt/mssql-tools/bin/sqlcmd `
            -S localhost `
            -U sa `
            -P $SA_PASSWORD `
            -d $DATABASE_NAME `
            -Q "SELECT @@VERSION AS 'SQL Server Version'"
        
        Write-Host "`n✓ Connection test successful!" -ForegroundColor Green
    } catch {
        Write-Host "`n✗ Connection test failed" -ForegroundColor Red
        Write-Host $_.Exception.Message -ForegroundColor Red
    }
}

Write-Host "`nPress any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
