# SQL Server Setup Guide for Sweet Delights

## Option 1: SQL Server Express (Recommended for Development)

### Step 1: Download and Install SQL Server Express

1. **Download SQL Server Express 2022:**
   - Visit: https://www.microsoft.com/en-us/sql-server/sql-server-downloads
   - Click "Download now" under "Express" edition (Free)
   - Run the installer

2. **Installation Steps:**
   - Choose "Basic" installation type
   - Accept the license terms
   - Choose installation location (default is fine)
   - Click "Install"
   - Wait for installation to complete (5-10 minutes)

3. **Install SQL Server Management Studio (SSMS):**
   - After SQL Server installation, click "Install SSMS"
   - Or download from: https://docs.microsoft.com/en-us/sql/ssms/download-sql-server-management-studio-ssms
   - Run the installer and follow the prompts

### Step 2: Configure SQL Server

1. **Enable SQL Server Authentication:**
   - Open SQL Server Management Studio (SSMS)
   - Connect to your server (usually `localhost` or `.\SQLEXPRESS`)
   - Right-click on server name → Properties
   - Go to "Security" page
   - Select "SQL Server and Windows Authentication mode"
   - Click OK
   - Restart SQL Server service

2. **Enable TCP/IP Protocol:**
   - Open "SQL Server Configuration Manager"
   - Expand "SQL Server Network Configuration"
   - Click "Protocols for SQLEXPRESS" (or your instance name)
   - Right-click "TCP/IP" → Enable
   - Restart SQL Server service

3. **Start SQL Server Browser Service:**
   - Open "Services" (Win + R → services.msc)
   - Find "SQL Server Browser"
   - Right-click → Properties
   - Set Startup type to "Automatic"
   - Click "Start" if not running

### Step 3: Create Database and User

1. **Open SSMS and connect to your server**

2. **Create Database:**
   ```sql
   CREATE DATABASE sweetdelights;
   GO
   ```

3. **Create Login and User:**
   ```sql
   -- Create SQL Server login
   CREATE LOGIN sweetdelights_user WITH PASSWORD = 'YourStrong@Passw0rd';
   GO

   -- Switch to the database
   USE sweetdelights;
   GO

   -- Create user for the database
   CREATE USER sweetdelights_user FOR LOGIN sweetdelights_user;
   GO

   -- Grant permissions
   ALTER ROLE db_owner ADD MEMBER sweetdelights_user;
   GO
   ```

### Step 4: Update Application Configuration

Edit `backend/src/main/resources/application.properties`:

```properties
# SQL Server Database Configuration
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true
spring.datasource.username=sweetdelights_user
spring.datasource.password=YourStrong@Passw0rd
```

**For Named Instance (e.g., SQLEXPRESS):**
```properties
spring.datasource.url=jdbc:sqlserver://localhost\\SQLEXPRESS:1433;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true
```

---

## Option 2: Docker SQL Server (Easy Setup)

### Step 1: Install Docker Desktop
- Download from: https://www.docker.com/products/docker-desktop
- Install and start Docker Desktop

### Step 2: Run SQL Server Container

Open PowerShell and run:

```powershell
docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=YourStrong@Passw0rd" `
  -p 1433:1433 --name sqlserver `
  -d mcr.microsoft.com/mssql/server:2022-latest
```

### Step 3: Create Database

```powershell
# Access SQL Server
docker exec -it sqlserver /opt/mssql-tools/bin/sqlcmd `
  -S localhost -U sa -P "YourStrong@Passw0rd"

# In sqlcmd prompt, run:
CREATE DATABASE sweetdelights;
GO
quit
```

### Step 4: Application Configuration

Use the default configuration in `application.properties`:
```properties
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=YourStrong@Passw0rd
```

---

## Option 3: Azure SQL Database (Production)

### Step 1: Create Azure SQL Database

1. **Login to Azure Portal:** https://portal.azure.com
2. Click "Create a resource"
3. Search for "SQL Database" and click "Create"
4. Fill in the details:
   - **Resource group:** Create new or select existing
   - **Database name:** sweetdelights
   - **Server:** Create new
     - Server name: `sweetdelights-server`
     - Server admin login: `sqladmin`
     - Password: Choose strong password
     - Location: Choose nearest
   - **Compute + storage:** Choose tier (Basic for dev/test)
5. Click "Review + create" → "Create"

### Step 2: Configure Firewall

1. Go to your SQL Server resource
2. Click "Firewalls and virtual networks"
3. Add your client IP address
4. Enable "Allow Azure services" if needed
5. Click "Save"

### Step 3: Application Configuration

```properties
spring.datasource.url=jdbc:sqlserver://sweetdelights-server.database.windows.net:1433;database=sweetdelights;encrypt=true;trustServerCertificate=false;hostNameInCertificate=*.database.windows.net
spring.datasource.username=sqladmin@sweetdelights-server
spring.datasource.password=YourAzurePassword
```

---

## Verify Database Connection

### Step 1: Build the Application

```bash
cd backend
mvn clean install
```

### Step 2: Run the Application

```bash
mvn spring-boot:run
```

### Step 3: Check Logs

You should see:
```
Hibernate: create table products (...)
Hibernate: create table users (...)
Hibernate: create table orders (...)
```

This confirms tables are being created successfully.

### Step 4: Verify Data in SSMS

```sql
USE sweetdelights;
GO

-- Check tables
SELECT * FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE';

-- Check sample data
SELECT * FROM products;
SELECT * FROM users;
SELECT * FROM orders;
```

---

## Database Connection String Parameters Explained

```
jdbc:sqlserver://localhost:1433;
  databaseName=sweetdelights;
  encrypt=true;                    // Enable encryption
  trustServerCertificate=true;     // Trust self-signed certificates (dev only)
  loginTimeout=30;                 // Connection timeout
  applicationName=SweetDelights    // App identifier in SQL logs
```

---

## Common Issues and Solutions

### Issue 1: "Cannot connect to SQL Server"

**Solution:**
- Verify SQL Server service is running
- Check firewall rules (port 1433)
- Enable TCP/IP protocol
- Check connection string

### Issue 2: "Login failed for user"

**Solution:**
- Verify username and password
- Check SQL Server Authentication is enabled
- Ensure user has permissions

### Issue 3: "This driver is not configured for integrated authentication"

**Solution:**
- Use SQL Server authentication (not Windows Authentication)
- Or add Windows authentication DLL to Java library path

### Issue 4: Connection timeout

**Solution:**
```properties
spring.datasource.hikari.connection-timeout=30000
spring.datasource.hikari.maximum-pool-size=5
```

---

## Production Best Practices

1. **Use Environment Variables:**
```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
```

2. **Connection Pooling:**
```properties
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=20000
```

3. **Security:**
- Never commit passwords to Git
- Use strong passwords (12+ characters, mixed case, numbers, symbols)
- Enable SSL/TLS encryption
- Restrict database user permissions

4. **Backup Strategy:**
```sql
-- Create backup
BACKUP DATABASE sweetdelights 
TO DISK = 'C:\Backup\sweetdelights.bak';

-- Restore backup
RESTORE DATABASE sweetdelights 
FROM DISK = 'C:\Backup\sweetdelights.bak';
```

---

## Database Migration Scripts

### Initial Schema (if needed manually)

```sql
USE sweetdelights;
GO

-- Products table
CREATE TABLE products (
    id BIGINT PRIMARY KEY IDENTITY(1,1),
    name NVARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    category NVARCHAR(100) NOT NULL,
    description NVARCHAR(MAX),
    stock INT NOT NULL,
    image NVARCHAR(10),
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE()
);

-- Product keywords table
CREATE TABLE product_keywords (
    product_id BIGINT,
    keyword NVARCHAR(255),
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Users table
CREATE TABLE users (
    id BIGINT PRIMARY KEY IDENTITY(1,1),
    name NVARCHAR(255) NOT NULL,
    email NVARCHAR(255) NOT NULL UNIQUE,
    password NVARCHAR(255) NOT NULL,
    role NVARCHAR(50) NOT NULL,
    created_at DATETIME2 DEFAULT GETDATE()
);

-- Orders table
CREATE TABLE orders (
    id BIGINT PRIMARY KEY IDENTITY(1,1),
    customer_id BIGINT NOT NULL,
    customer_name NVARCHAR(255) NOT NULL,
    customer_email NVARCHAR(255) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    status NVARCHAR(50) NOT NULL,
    delivery_address NVARCHAR(500) NOT NULL,
    notes NVARCHAR(MAX),
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE()
);

-- Order items table
CREATE TABLE order_items (
    id BIGINT PRIMARY KEY IDENTITY(1,1),
    order_id BIGINT,
    product_id BIGINT NOT NULL,
    product_name NVARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    quantity INT NOT NULL,
    product_image NVARCHAR(10),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Indexes for better performance
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_users_email ON users(email);
```

---

## Quick Start Commands

### Windows PowerShell

```powershell
# Check SQL Server is running
Get-Service -Name "MSSQL*"

# Start SQL Server
Start-Service -Name "MSSQL$SQLEXPRESS"

# Stop SQL Server
Stop-Service -Name "MSSQL$SQLEXPRESS"
```

### Using SQLCMD

```bash
# Connect to database
sqlcmd -S localhost -U sa -P "YourStrong@Passw0rd" -d sweetdelights

# Run query
sqlcmd -S localhost -U sa -P "YourStrong@Passw0rd" -Q "SELECT * FROM products"

# Execute script file
sqlcmd -S localhost -U sa -P "YourStrong@Passw0rd" -i schema.sql
```

---

## Monitoring and Maintenance

### Check Database Size
```sql
SELECT 
    DB_NAME() AS DatabaseName,
    (SUM(size) * 8 / 1024) AS SizeMB
FROM sys.master_files
WHERE database_id = DB_ID();
```

### View Active Connections
```sql
SELECT 
    DB_NAME(dbid) AS DatabaseName,
    COUNT(dbid) AS NumberOfConnections
FROM sys.sysprocesses
WHERE dbid > 0
GROUP BY dbid;
```

### Performance Monitoring
```sql
-- Long running queries
SELECT 
    sqltext.TEXT,
    req.session_id,
    req.status,
    req.command,
    req.cpu_time,
    req.total_elapsed_time
FROM sys.dm_exec_requests req
CROSS APPLY sys.dm_exec_sql_text(sql_handle) AS sqltext;
```

---

**Need Help?**
- SQL Server Documentation: https://docs.microsoft.com/en-us/sql/
- Spring Boot SQL Server Guide: https://spring.io/guides/gs/accessing-data-jpa/
- JDBC Driver Docs: https://docs.microsoft.com/en-us/sql/connect/jdbc/

**Your database is now ready for production use! 🎉**
