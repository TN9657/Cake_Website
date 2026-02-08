# SQL Server Integration Summary

## ✅ What Has Been Changed

The Sweet Delights application has been updated to use **SQL Server** instead of H2 in-memory database for data persistence.

### Files Modified

1. **backend/pom.xml**
   - Replaced H2 dependency with SQL Server JDBC driver
   - Added `mssql-jdbc` dependency

2. **backend/src/main/resources/application.properties**
   - Updated database connection URL for SQL Server
   - Changed dialect to `SQLServerDialect`
   - Removed H2 console configuration
   - Added SQL Server specific properties

3. **Documentation Files Updated:**
   - README.md
   - SETUP.md
   - backend/README.md

### New Files Created

1. **SQL_SERVER_SETUP.md** - Comprehensive SQL Server setup guide with 3 options:
   - Option 1: SQL Server Express (Local installation)
   - Option 2: Docker (Recommended for development)
   - Option 3: Azure SQL Database (Cloud/Production)

2. **QUICK_START_SQL.md** - Quick reference guide with:
   - Fast setup commands
   - Connection string examples
   - Troubleshooting tips
   - Useful SQL queries

3. **setup-database.ps1** - Automated PowerShell script for Windows
   - Interactive setup wizard
   - Docker container management
   - Database creation and verification
   - Connection testing

4. **setup-database.sh** - Automated Bash script for Linux/Mac
   - Same features as PowerShell script
   - Cross-platform compatible

## 🚀 How to Setup SQL Server

### Quickest Method (Docker - Recommended)

#### Windows:
```powershell
.\setup-database.ps1
```

#### Linux/Mac:
```bash
chmod +x setup-database.sh
./setup-database.sh
```

The scripts will:
- ✅ Check if Docker is installed and running
- ✅ Create SQL Server container
- ✅ Create `sweetdelights` database
- ✅ Verify connection
- ✅ Display connection information
- ✅ Test database connectivity

### Manual Setup

```bash
# Start SQL Server in Docker
docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=YourStrong@Passw0rd" \
  -p 1433:1433 --name sqlserver \
  -d mcr.microsoft.com/mssql/server:2022-latest

# Create database
docker exec -it sqlserver /opt/mssql-tools/bin/sqlcmd \
  -S localhost -U sa -P "YourStrong@Passw0rd" \
  -Q "CREATE DATABASE sweetdelights"
```

## 📊 Database Configuration

### Default Connection Settings

```properties
# application.properties
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=YourStrong@Passw0rd
spring.datasource.driverClassName=com.microsoft.sqlserver.jdbc.SQLServerDriver

spring.jpa.database-platform=org.hibernate.dialect.SQLServerDialect
spring.jpa.hibernate.ddl-auto=update
```

### Connection String Format

```
jdbc:sqlserver://[server]:[port];databaseName=[database];encrypt=true;trustServerCertificate=true
```

**Examples:**

**Local Default:**
```
jdbc:sqlserver://localhost:1433;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true
```

**Named Instance (SQLEXPRESS):**
```
jdbc:sqlserver://localhost\SQLEXPRESS;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true
```

**Remote Server:**
```
jdbc:sqlserver://192.168.1.100:1433;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true
```

**Azure SQL:**
```
jdbc:sqlserver://yourserver.database.windows.net:1433;database=sweetdelights;encrypt=true;trustServerCertificate=false
```

## 🗄️ Database Schema

The application will automatically create these tables on first run:

### Tables Created by Hibernate

1. **products**
   - Product information
   - Pricing and inventory
   - Categories and descriptions

2. **product_keywords**
   - Searchable keywords for products
   - Many-to-one relationship with products

3. **users**
   - User accounts (customers and owners)
   - Authentication credentials
   - Role-based access

4. **orders**
   - Customer orders
   - Order status and delivery info
   - Order totals

5. **order_items**
   - Individual items in orders
   - Product details and quantities
   - Pricing snapshots

### Sample Data

The `DataInitializer` class will insert:
- 2 default users (owner and customer)
- 6 sample products across different categories

## 🔧 Management Tools

### Recommended Tools

1. **SQL Server Management Studio (SSMS)** - Windows
   - Download: https://aka.ms/ssmsfullsetup
   - Full-featured, official Microsoft tool

2. **Azure Data Studio** - Cross-platform
   - Download: https://aka.ms/azuredatastudio
   - Modern, lightweight alternative

3. **DBeaver** - Universal
   - Download: https://dbeaver.io
   - Supports multiple database types

4. **Command Line (sqlcmd)**
   ```bash
   sqlcmd -S localhost -U sa -P "YourStrong@Passw0rd" -d sweetdelights
   ```

### Quick SQL Queries

```sql
-- View all tables
SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE';

-- Count records
SELECT 
    (SELECT COUNT(*) FROM products) AS Products,
    (SELECT COUNT(*) FROM users) AS Users,
    (SELECT COUNT(*) FROM orders) AS Orders;

-- View products
SELECT * FROM products;

-- View recent orders
SELECT TOP 10 * FROM orders ORDER BY created_at DESC;
```

## 🐳 Docker Commands Reference

```bash
# Container Management
docker ps                              # List running containers
docker ps -a                           # List all containers
docker start sqlserver                 # Start container
docker stop sqlserver                  # Stop container
docker restart sqlserver               # Restart container
docker rm -f sqlserver                 # Remove container

# Logs and Monitoring
docker logs sqlserver                  # View logs
docker logs -f sqlserver               # Follow logs
docker stats sqlserver                 # View resource usage

# Execute Commands
docker exec -it sqlserver bash         # Access container shell
docker exec sqlserver /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P "YourStrong@Passw0rd"

# Backup and Restore
docker exec sqlserver /opt/mssql-tools/bin/sqlcmd \
  -S localhost -U sa -P "YourStrong@Passw0rd" \
  -Q "BACKUP DATABASE sweetdelights TO DISK='/var/opt/mssql/data/sweetdelights.bak'"

docker cp sqlserver:/var/opt/mssql/data/sweetdelights.bak ./backup.bak
```

## 🔐 Security Best Practices

### For Development

1. **Use Strong Passwords**
   - Minimum 8 characters
   - Mix of uppercase, lowercase, numbers, symbols
   - Example: `YourStrong@Passw0rd`

2. **Don't Commit Credentials**
   - Use environment variables
   - Add to `.gitignore`

```properties
# Use environment variables
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
```

3. **Limit Database Permissions**
   - Create application-specific user
   - Grant only necessary permissions

```sql
CREATE LOGIN app_user WITH PASSWORD = 'YourStrong@Passw0rd';
USE sweetdelights;
CREATE USER app_user FOR LOGIN app_user;
ALTER ROLE db_datareader ADD MEMBER app_user;
ALTER ROLE db_datawriter ADD MEMBER app_user;
```

### For Production

1. **Use Azure SQL or Managed Instance**
2. **Enable SSL/TLS encryption**
3. **Set up regular backups**
4. **Implement connection pooling**
5. **Monitor database performance**
6. **Use Azure Key Vault for secrets**

## 📈 Performance Optimization

### Connection Pool Settings

```properties
# HikariCP configuration
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=20000
spring.datasource.hikari.idle-timeout=300000
spring.datasource.hikari.max-lifetime=1200000
```

### Indexes for Better Performance

```sql
-- Already created by Hibernate
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_users_email ON users(email);
```

## 🧪 Testing the Setup

### 1. Check Database Connection

```bash
# Test using sqlcmd
docker exec -it sqlserver /opt/mssql-tools/bin/sqlcmd \
  -S localhost -U sa -P "YourStrong@Passw0rd" \
  -Q "SELECT DB_NAME() AS CurrentDatabase"
```

### 2. Run the Application

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### 3. Verify Tables Created

Look for logs:
```
Hibernate: create table products (...)
Hibernate: create table users (...)
Hibernate: create table orders (...)
```

### 4. Check Sample Data

```sql
SELECT * FROM products;
SELECT * FROM users;
```

Should show 6 products and 2 users.

### 5. Test API Endpoints

```bash
# Get all products
curl http://localhost:8080/api/products

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"customer@example.com","password":"customer123"}'
```

## ❓ Troubleshooting

### Issue: Cannot connect to SQL Server

**Solutions:**
- Verify Docker container is running: `docker ps`
- Check SQL Server logs: `docker logs sqlserver`
- Restart container: `docker restart sqlserver`
- Check firewall rules (port 1433)

### Issue: Login failed

**Solutions:**
- Verify password meets requirements
- Check username and password in application.properties
- Try: `YourStrong@Passw0rd` or `SqlServer2022!`

### Issue: Database does not exist

**Solution:**
```bash
docker exec -it sqlserver /opt/mssql-tools/bin/sqlcmd \
  -S localhost -U sa -P "YourStrong@Passw0rd" \
  -Q "CREATE DATABASE sweetdelights"
```

### Issue: Port 1433 already in use

**Solution:**
Use different port:
```bash
docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=YourStrong@Passw0rd" \
  -p 1434:1433 --name sqlserver \
  -d mcr.microsoft.com/mssql/server:2022-latest

# Update connection string
spring.datasource.url=jdbc:sqlserver://localhost:1434;...
```

## 📚 Additional Resources

- **SQL Server Setup Guide:** [SQL_SERVER_SETUP.md](SQL_SERVER_SETUP.md)
- **Quick Start Guide:** [QUICK_START_SQL.md](QUICK_START_SQL.md)
- **Main README:** [README.md](README.md)
- **Setup Instructions:** [SETUP.md](SETUP.md)

### Official Documentation

- SQL Server: https://docs.microsoft.com/en-us/sql/
- Spring Data JPA: https://spring.io/projects/spring-data-jpa
- JDBC Driver: https://docs.microsoft.com/en-us/sql/connect/jdbc/
- Docker SQL Server: https://hub.docker.com/_/microsoft-mssql-server

## ✅ Verification Checklist

Before running the application, ensure:

- [ ] Docker Desktop is installed and running
- [ ] SQL Server container is running (`docker ps`)
- [ ] Database `sweetdelights` exists
- [ ] Can connect via sqlcmd or SSMS
- [ ] `application.properties` has correct connection details
- [ ] Maven dependencies downloaded (`mvn clean install`)
- [ ] Port 1433 is not blocked by firewall
- [ ] Password meets SQL Server requirements

## 🎯 What's Next?

1. **Start the backend:**
   ```bash
   cd backend
   mvn spring-boot:run
   ```

2. **Start the frontend:**
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080/api

4. **Login with default accounts:**
   - Owner: owner@sweetdelights.com / owner123
   - Customer: customer@example.com / customer123

---

**🎉 Your Sweet Delights application is now running with SQL Server!**

For questions or issues, refer to the detailed guides or create an issue in the repository.
