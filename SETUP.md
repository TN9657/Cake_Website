# Sweet Delights - Quick Start Guide

## 🚀 Setup Instructions

### Frontend Setup (React)

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The React app will open at `http://localhost:3000`

### Backend Setup (Java Spring Boot)

1. **Set up SQL Server Database:**
   
   See [SQL_SERVER_SETUP.md](SQL_SERVER_SETUP.md) for detailed instructions.
   
   **Quick Docker Setup:**
   ```bash
   docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=YourStrong@Passw0rd" -p 1433:1433 --name sqlserver -d mcr.microsoft.com/mssql/server:2022-latest
   
   docker exec -it sqlserver /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P "YourStrong@Passw0rd" -Q "CREATE DATABASE sweetdelights"
   ```

2. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

3. **Configure Database (if needed):**
   
   Edit `src/main/resources/application.properties` with your SQL Server credentials:
   ```properties
   spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=sweetdelights;encrypt=true;trustServerCertificate=true
   spring.datasource.username=sa
   spring.datasource.password=YourStrong@Passw0rd
   ```

4. **Build the project:**
   ```bash
   mvn clean install
   ```

5. **Run the application:**
   ```bash
   mvn spring-boot:run
   ```

   The API server will start at `http://localhost:8080`

## 🎨 Design Features Implemented

### Color Palette
- **Dark Roast Brown:** #3E2723
- **Chocolate Brown:** #5D4037
- **Caramel:** #8D6E63
- **Latte Beige:** #D7CCC8
- **Cream White:** #EFEBE9

### Typography
- **Headings:** Poppins (Google Fonts)
- **Body:** Inter (Google Fonts)

### Animations & Micro-interactions
✅ Button hover effects with lift animation  
✅ Card hover with shadow expansion  
✅ Image zoom on hover  
✅ Toast notifications with slide-in animation  
✅ Smooth transitions throughout  
✅ Loading spinner  
✅ Fade-in animations  

## 📱 Pages Implemented

### Customer Portal
1. **Landing Page**
   - Hero section with gradient background
   - Category showcase with icons
   - Feature highlights
   - Customer testimonials
   - Call-to-action sections

2. **Login/Signup Page**
   - Tabbed interface (Login/Signup)
   - Account type selector (Customer/Owner)
   - Form validation
   - Icon-enhanced inputs

3. **Customer Dashboard**
   - Product grid with cards
   - Search functionality
   - Category filters
   - Keyword filters (chips)
   - Responsive grid layout

4. **Product Detail Page**
   - Large product image
   - Price and description
   - Keyword tags
   - Stock availability
   - Quantity selector
   - Add to cart button

5. **Shopping Cart**
   - Item list with images
   - Quantity controls
   - Price calculations
   - Order summary
   - Proceed to checkout

6. **Checkout Page**
   - Delivery details form
   - Order summary with items
   - Total calculation
   - Place order button

7. **My Orders**
   - Order history list
   - Expandable order details
   - Status badges
   - Order items breakdown

### Owner Portal
1. **Owner Dashboard**
   - Statistics cards (Products, Orders, Revenue, Alerts)
   - Quick action buttons
   - Recent activity feed

2. **Products Management**
   - Product table with actions
   - Add/Edit product modal
   - Image selector (emojis)
   - Form validation
   - Delete confirmation

3. **Orders Management**
   - Orders table
   - Status dropdown selector
   - Expandable order details
   - Customer information
   - Order items display

## 🔑 Default Login Credentials

### Owner Account
- Email: `owner@sweetdelights.com`
- Password: `owner123`

### Customer Account
- Email: `customer@example.com`
- Password: `customer123`

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router DOM v6
- Tailwind CSS 3
- Axios for API calls
- Google Fonts (Poppins, Inter)

### Backend
- Java 17
- Spring Boot 3.2.1
- Spring Data JPA
- H2 In-Memory Database
- Maven
- Lombok

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login

### Products
- `GET /api/products` - All products
- `GET /api/products/{id}` - Single product
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Orders
- `GET /api/orders` - All orders
- `GET /api/orders/customer/{id}` - Customer orders
- `POST /api/orders` - Create order
- `PUT /api/orders/{id}/status` - Update status

### Categories
- `GET /api/categories` - All categories

## 🎯 Features

### Customer Features
✅ Browse products by category  
✅ Search with keywords  
✅ Add items to cart  
✅ Adjust quantities  
✅ Place orders  
✅ View order history  
✅ Responsive design  

### Owner Features
✅ Dashboard with metrics  
✅ Product CRUD operations  
✅ Order management  
✅ Status updates  
✅ Stock tracking  
✅ Low stock alerts  

### Design Features
✅ Premium brown color scheme  
✅ Bakery-themed icons (🧁🍰🥐🍪☕)  
✅ Smooth animations  
✅ Hover effects  
✅ Toast notifications  
✅ Responsive layout  
✅ Clean typography  
✅ Professional UI/UX  

## 🗄️ Database Access

**SQL Server Management:**
- Use SQL Server Management Studio (SSMS)
- Or Azure Data Studio
- Or command line: `sqlcmd -S localhost -U sa -P "YourStrong@Passw0rd" -d sweetdelights`

**Connection Details:**
- Server: `localhost` or `localhost\SQLEXPRESS`
- Database: `sweetdelights`
- Username: `sa`
- Password: `YourStrong@Passw0rd`

**View Data:**
```sql
USE sweetdelights;
SELECT * FROM products;
SELECT * FROM users;
SELECT * FROM orders;
```

## 📝 Notes

1. The frontend uses **localStorage** for cart and local data persistence
2. The backend uses **SQL Server database** for permanent data storage
3. For production, configure SQL Server with proper credentials
4. Implement proper JWT authentication for production
5. Add password hashing (BCrypt) for security
6. Set up proper CORS configuration for production domains
7. Configure database backups for production

## 🎨 Customization

### Change Colors
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  'dark-roast': '#3E2723',
  'chocolate': '#5D4037',
  // Add your colors here
}
```

### Add New Categories
Edit both:
- Frontend: Update category arrays in components
- Backend: Add to CategoryController

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the 'build' folder
```

### Backend (Heroku/Railway)
```bash
cd backend
mvn clean package
# Deploy the JAR file from target/
```

## 📞 Support

For issues or questions, refer to:
- React Documentation: https://react.dev
- Spring Boot Documentation: https://spring.io/projects/spring-boot
- Tailwind CSS: https://tailwindcss.com

---

**Enjoy your Sweet Delights application! 🧁✨**
