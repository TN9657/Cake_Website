# Quick SQL Server Setup Reference

## 🚀 Fastest Way to Get Started (Docker)

### Step 1: Install Docker Desktop
Download and install from: https://www.docker.com/products/docker-desktop

### Step 2: Run These Commands in PowerShell

```powershell
# Start SQL Server container
docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=YourStrong@Passw0rd" `
  -p 1433:1433 --name sqlserver `
  -d mcr.microsoft.com/mssql/server:2022-latest

# Wait 30 seconds for SQL Server to start, then create database
docker exec -it sqlserver /opt/mssql-tools/bin/sqlcmd `
  -S localhost -U sa -P "YourStrong@Passw0rd" `
  -Q "CREATE DATABASE sweetdelights"

# Verify database was created
docker exec -it sqlserver /opt/mssql-tools/bin/sqlcmd `
  -S localhost -U sa -P "YourStrong@Passw0rd" `
  -Q "SELECT name FROM sys.databases"
```

### Step 3: Done! Now run your Spring Boot app

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

---

## 🔧 Connection String Reference

### Default Configuration (Docker/Local)
```properties
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=YourStrong@Passw0rd
```

### Named Instance (SQLEXPRESS)
```properties
spring.datasource.url=jdbc:sqlserver://localhost\\SQLEXPRESS;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=YourPassword
```

### Remote Server
```properties
spring.datasource.url=jdbc:sqlserver://192.168.1.100:1433;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Azure SQL
```properties
spring.datasource.url=jdbc:sqlserver://yourserver.database.windows.net:1433;database=sweetdelights;encrypt=true;trustServerCertificate=false
spring.datasource.username=sqladmin@yourserver
spring.datasource.password=YourAzurePassword
```

---

## 🛠️ Useful Docker Commands

```powershell
# Stop SQL Server
docker stop sqlserver

# Start SQL Server
docker start sqlserver

# Remove SQL Server container
docker rm -f sqlserver

# View logs
docker logs sqlserver

# Access SQL Server command line
docker exec -it sqlserver /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P "YourStrong@Passw0rd"

# Backup database
docker exec sqlserver /opt/mssql-tools/bin/sqlcmd `
  -S localhost -U sa -P "YourStrong@Passw0rd" `
  -Q "BACKUP DATABASE sweetdelights TO DISK = '/var/opt/mssql/data/sweetdelights.bak'"

# Copy backup file from container
docker cp sqlserver:/var/opt/mssql/data/sweetdelights.bak ./sweetdelights.bak
```

---

## 📊 Useful SQL Queries

```sql
-- View all tables
SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE';

-- View all products
SELECT * FROM products;

-- View all users
SELECT * FROM users;

-- View all orders with items
SELECT o.id, o.customer_name, o.total, o.status, oi.product_name, oi.quantity
FROM orders o
JOIN order_items oi ON o.id = oi.order_id;

-- Count records
SELECT 
    (SELECT COUNT(*) FROM products) AS TotalProducts,
    (SELECT COUNT(*) FROM users) AS TotalUsers,
    (SELECT COUNT(*) FROM orders) AS TotalOrders;

-- Get database size
SELECT 
    DB_NAME() AS DatabaseName,
    SUM(size) * 8 / 1024 AS SizeMB
FROM sys.master_files
WHERE database_id = DB_ID();

-- View recent orders
SELECT TOP 10 * FROM orders ORDER BY created_at DESC;

-- Clear all data (careful!)
DELETE FROM order_items;
DELETE FROM orders;
DELETE FROM product_keywords;
DELETE FROM products;
DELETE FROM users;
```

---

## ⚠️ Troubleshooting

### Error: "Cannot connect to SQL Server"
```powershell
# Check if container is running
docker ps

# Check logs for errors
docker logs sqlserver

# Restart container
docker restart sqlserver
```

### Error: "Login failed for user 'sa'"
- Make sure password meets SQL Server requirements (8+ chars, uppercase, lowercase, numbers, symbols)
- Try: `YourStrong@Passw0rd` or `SqlServer2022!`

### Error: "Database 'sweetdelights' does not exist"
```powershell
# Create database manually
docker exec -it sqlserver /opt/mssql-tools/bin/sqlcmd `
  -S localhost -U sa -P "YourStrong@Passw0rd" `
  -Q "CREATE DATABASE sweetdelights"
```

### Port 1433 already in use
```powershell
# Use a different port
docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=YourStrong@Passw0rd" `
  -p 1434:1433 --name sqlserver `
  -d mcr.microsoft.com/mssql/server:2022-latest

# Update connection string
spring.datasource.url=jdbc:sqlserver://localhost:1434;...
```

---

## 🔐 Security Best Practices

1. **Change Default Password:**
```properties
# Use strong password
spring.datasource.password=${DB_PASSWORD}
```

2. **Use Environment Variables:**
```bash
# Windows PowerShell
$env:DB_PASSWORD="YourStrong@Passw0rd"

# Linux/Mac
export DB_PASSWORD="YourStrong@Passw0rd"
```

3. **Create Application-Specific User:**
```sql
USE sweetdelights;
GO

CREATE LOGIN app_user WITH PASSWORD = 'YourStrong@Passw0rd';
CREATE USER app_user FOR LOGIN app_user;
ALTER ROLE db_datareader ADD MEMBER app_user;
ALTER ROLE db_datawriter ADD MEMBER app_user;
GO
```

---

## 📱 SQL Server Management Tools

1. **SQL Server Management Studio (SSMS)** - Windows only, full-featured
   - Download: https://aka.ms/ssmsfullsetup

2. **Azure Data Studio** - Cross-platform, modern
   - Download: https://aka.ms/azuredatastudio

3. **DBeaver** - Universal database tool
   - Download: https://dbeaver.io

4. **Command Line:**
   ```bash
   sqlcmd -S localhost -U sa -P "YourStrong@Passw0rd" -d sweetdelights
   ```

---

## ✅ Verification Checklist

- [ ] Docker Desktop installed and running
- [ ] SQL Server container running (`docker ps`)
- [ ] Database 'sweetdelights' created
- [ ] Can connect with sqlcmd or SSMS
- [ ] application.properties updated with correct credentials
- [ ] Maven build successful (`mvn clean install`)
- [ ] Spring Boot app starts without errors
- [ ] Tables created automatically (check logs for "Hibernate: create table...")
- [ ] Sample data inserted (products, users)
- [ ] Frontend can connect to backend

---

## 🎯 Full Setup in One Script

Save as `setup-database.ps1`:

```powershell
# Setup SQL Server for Sweet Delights

Write-Host "Starting SQL Server container..." -ForegroundColor Green
docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=YourStrong@Passw0rd" `
  -p 1433:1433 --name sqlserver `
  -d mcr.microsoft.com/mssql/server:2022-latest

Write-Host "Waiting for SQL Server to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 30

Write-Host "Creating database..." -ForegroundColor Green
docker exec -it sqlserver /opt/mssql-tools/bin/sqlcmd `
  -S localhost -U sa -P "YourStrong@Passw0rd" `
  -Q "CREATE DATABASE sweetdelights"

Write-Host "Verifying database..." -ForegroundColor Green
docker exec -it sqlserver /opt/mssql-tools/bin/sqlcmd `
  -S localhost -U sa -P "YourStrong@Passw0rd" `
  -Q "SELECT name FROM sys.databases WHERE name = 'sweetdelights'"

Write-Host "`nDatabase setup complete! ✅" -ForegroundColor Green
Write-Host "`nConnection String:" -ForegroundColor Cyan
Write-Host "jdbc:sqlserver://localhost:1433;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true"
Write-Host "`nUsername: sa"
Write-Host "Password: YourStrong@Passw0rd"
```

Run with: `.\setup-database.ps1`

---

**Need more help? See [SQL_SERVER_SETUP.md](SQL_SERVER_SETUP.md) for detailed instructions.**
