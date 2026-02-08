# Sweet Delights Backend API

## Prerequisites
- Java 17 or higher
- Maven 3.6+
- SQL Server (Express/Docker/Azure)

## Database Setup

**Before running the application, you must set up SQL Server!**

See [SQL_SERVER_SETUP.md](../SQL_SERVER_SETUP.md) for detailed instructions.

### Quick Setup (Docker):
```bash
docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=YourStrong@Passw0rd" -p 1433:1433 --name sqlserver -d mcr.microsoft.com/mssql/server:2022-latest

docker exec -it sqlserver /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P "YourStrong@Passw0rd" -Q "CREATE DATABASE sweetdelights"
```

### Configuration:
Update `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=YourStrong@Passw0rd
```

## Running the Application

### Option 1: Using Maven
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Option 2: Using Java
```bash
cd backend
mvn clean package
java -jar target/pastry-backend-1.0.0.jar
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/category/{category}` - Get products by category
- `GET /api/products/search?query=...` - Search products
- `POST /api/products` - Create new product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/{id}` - Get order by ID
- `GET /api/orders/customer/{customerId}` - Get orders by customer
- `GET /api/orders/status/{status}` - Get orders by status
- `POST /api/orders` - Create new order
- `PUT /api/orders/{id}/status` - Update order status
- `DELETE /api/orders/{id}` - Delete order

### Categories
- `GET /api/categories` - Get all categories

## H2 Database Console
**Note:** The application now uses SQL Server instead of H2.

To manage your SQL Server database:
- Use SQL Server Management Studio (SSMS)
- Or Azure Data Studio
- Or connect via command line: `sqlcmd -S localhost -U sa -P "YourStrong@Passw0rd" -d sweetdelights`

## Database Credentials
### Owner
- Email: owner@sweetdelights.com
- Password: owner123

### Customer
- Email: customer@example.com
- Password: customer123

## Testing the API
You can use tools like Postman, Insomnia, or curl to test the API endpoints.

Example:
```bash
curl http://localhost:8080/api/products
```
