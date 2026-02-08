# Sweet Delights - Project Structure

```
Cake Website/
│
├── frontend/                          # React Frontend Application
│   ├── public/
│   │   └── index.html                # HTML template with Google Fonts
│   │
│   ├── src/
│   │   ├── components/               # Reusable Components
│   │   │   ├── Navbar.js            # Navigation bar (Customer & Owner)
│   │   │   ├── Footer.js            # Footer with contact info
│   │   │   ├── Toast.js             # Toast notification component
│   │   │   └── OwnerSidebar.js      # Owner portal sidebar navigation
│   │   │
│   │   ├── pages/                    # Page Components
│   │   │   ├── LandingPage.js       # Home page with hero & categories
│   │   │   ├── LoginPage.js         # Login/Signup with role selection
│   │   │   ├── CustomerDashboard.js # Product browsing & filtering
│   │   │   ├── ProductDetail.js     # Single product view with cart
│   │   │   ├── Cart.js              # Shopping cart page
│   │   │   ├── Checkout.js          # Checkout form & order summary
│   │   │   ├── MyOrders.js          # Customer order history
│   │   │   ├── OwnerDashboard.js    # Owner metrics & quick actions
│   │   │   ├── OwnerProducts.js     # Product CRUD management
│   │   │   └── OwnerOrders.js       # Order management & status updates
│   │   │
│   │   ├── services/
│   │   │   └── api.js               # Axios API configuration & endpoints
│   │   │
│   │   ├── App.js                   # Main app with routing & state
│   │   ├── index.js                 # React root
│   │   └── index.css                # Global styles with animations
│   │
│   ├── package.json                 # Dependencies & scripts
│   ├── tailwind.config.js           # Tailwind custom theme
│   ├── postcss.config.js            # PostCSS configuration
│   └── .gitignore
│
├── backend/                          # Java Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/sweetdelights/pastry/
│   │   │   │   ├── config/
│   │   │   │   │   └── WebConfig.java          # CORS configuration
│   │   │   │   │
│   │   │   │   ├── model/                      # Entity Models
│   │   │   │   │   ├── Product.java            # Product entity
│   │   │   │   │   ├── User.java               # User entity
│   │   │   │   │   ├── Order.java              # Order entity
│   │   │   │   │   └── OrderItem.java          # Order item entity
│   │   │   │   │
│   │   │   │   ├── repository/                 # JPA Repositories
│   │   │   │   │   ├── ProductRepository.java
│   │   │   │   │   ├── UserRepository.java
│   │   │   │   │   └── OrderRepository.java
│   │   │   │   │
│   │   │   │   ├── service/                    # Business Logic
│   │   │   │   │   ├── ProductService.java
│   │   │   │   │   ├── UserService.java
│   │   │   │   │   └── OrderService.java
│   │   │   │   │
│   │   │   │   ├── controller/                 # REST Controllers
│   │   │   │   │   ├── ProductController.java  # Product endpoints
│   │   │   │   │   ├── OrderController.java    # Order endpoints
│   │   │   │   │   ├── AuthController.java     # Auth endpoints
│   │   │   │   │   └── CategoryController.java # Category endpoints
│   │   │   │   │
│   │   │   │   ├── dto/
│   │   │   │   │   └── CategoryResponse.java   # Category DTO
│   │   │   │   │
│   │   │   │   ├── exception/
│   │   │   │   │   └── GlobalExceptionHandler.java  # Error handling
│   │   │   │   │
│   │   │   │   ├── DataInitializer.java        # Sample data loader
│   │   │   │   └── PastryApplication.java      # Main application
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties      # Application config
│   │   │
│   │   └── test/                               # Test files
│   │
│   ├── pom.xml                                 # Maven dependencies
│   ├── README.md                               # Backend documentation
│   └── .gitignore
│
├── README.md                                   # Main project README
└── SETUP.md                                    # Setup & deployment guide

```

## 🎨 Design System

### Color Variables (Tailwind)
```javascript
'dark-roast': '#3E2723'   // Dark brown backgrounds, headers
'chocolate': '#5D4037'    // Buttons, accents
'caramel': '#8D6E63'      // Secondary elements, hover states
'latte': '#D7CCC8'        // Light backgrounds, borders
'cream': '#EFEBE9'        // Page backgrounds, cards
```

### Typography
- **Font Family (Headings):** Poppins - Bold, clean, modern
- **Font Family (Body):** Inter - Readable, professional
- **Font Sizes:** Responsive scale (text-sm to text-6xl)

### Components Style Guide

#### Buttons
- **Primary:** `bg-chocolate text-white rounded-lg btn-hover`
- **Secondary:** `bg-caramel text-white rounded-lg btn-hover`
- **Outline:** `border-2 border-chocolate text-chocolate`

#### Cards
- **Product Card:** White bg, rounded-xl, shadow-md, card-hover
- **Stat Card:** Gradient bg, rounded-xl, shadow-lg
- **Info Card:** bg-cream, rounded-xl

#### Forms
- **Input:** `border-2 border-latte focus:border-caramel rounded-lg`
- **Select:** Same as input with dropdown arrow
- **Textarea:** Same with resize-none

### Iconography
- 🧁 - Pastries, main logo
- 🍰 - Cakes
- 🍪 - Cookies
- 🥐 - Rolls/Bread
- ☕ - Drinks/Coffee
- 🛒 - Cart
- 📦 - Orders
- 👤 - User/Customer
- 🏪 - Owner/Shop
- 📊 - Dashboard/Stats

## 🔄 Data Flow

### Customer Flow
```
Landing Page → Login/Signup → Customer Dashboard
    ↓
Product Detail → Add to Cart → Shopping Cart
    ↓
Checkout → Place Order → My Orders
```

### Owner Flow
```
Login → Owner Dashboard
    ↓
    ├── Products Management (CRUD)
    └── Orders Management (Status Updates)
```

## 🗄️ Database Schema

### Products Table
- id (PK)
- name
- price
- category
- description
- keywords (List)
- stock
- image
- created_at
- updated_at

### Users Table
- id (PK)
- name
- email (unique)
- password
- role (customer/owner)
- created_at

### Orders Table
- id (PK)
- customer_id (FK)
- customer_name
- customer_email
- total
- status
- delivery_address
- notes
- created_at
- updated_at

### Order Items Table
- id (PK)
- order_id (FK)
- product_id
- product_name
- price
- quantity
- product_image

## 🔐 Authentication Flow

1. **Signup:**
   - User fills form with name, email, password, role
   - Backend validates and creates user
   - Returns user data + mock JWT token
   - Frontend stores in localStorage

2. **Login:**
   - User provides email + password
   - Backend authenticates
   - Returns user data + mock JWT token
   - Frontend stores in localStorage

3. **Protected Routes:**
   - Check localStorage for user
   - Verify role matches route requirement
   - Redirect if unauthorized

## 🎯 Key Features

### Search & Filter
- Text search by product name
- Category filter
- Keyword filter (multi-select chips)
- Real-time filtering

### Shopping Cart
- Add/remove items
- Update quantities
- Persist in localStorage
- Badge counter on navbar

### Order Management
- Create orders from cart
- Track order status
- View order history
- Owner can update status

### Product Management
- CRUD operations
- Image selection (emoji picker)
- Stock tracking
- Low stock alerts

## 🌐 API Integration

### Frontend ↔ Backend Communication
- Base URL: `http://localhost:8080/api`
- Uses Axios for HTTP requests
- Token in Authorization header
- CORS enabled for localhost:3000

### Error Handling
- Global exception handler in backend
- Validation error messages
- Toast notifications in frontend
- HTTP status codes

## 📱 Responsive Breakpoints

- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 1024px (md, lg)
- **Desktop:** > 1024px (xl, 2xl)

### Responsive Grid
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3-4 columns

## ⚡ Performance Optimizations

1. **Frontend:**
   - Lazy loading for routes
   - Memoization for expensive calculations
   - Debounced search input
   - Optimized images

2. **Backend:**
   - JPA query optimization
   - Connection pooling
   - Response compression
   - Caching strategies

## 🧪 Testing Strategy

### Frontend Testing
- Component unit tests (Jest)
- Integration tests (React Testing Library)
- E2E tests (Cypress)

### Backend Testing
- Unit tests (JUnit)
- Integration tests (Spring Boot Test)
- API tests (MockMvc)

## 🚀 Deployment

### Frontend
- Build: `npm run build`
- Deploy to: Vercel, Netlify, AWS S3
- Environment variables for API URL

### Backend
- Package: `mvn clean package`
- Deploy to: Heroku, Railway, AWS EC2
- Configure production database
- Set environment variables

## 📊 Future Enhancements

1. **Features:**
   - Payment gateway integration
   - Email notifications
   - Product reviews & ratings
   - Wishlists
   - Discount codes
   - Analytics dashboard

2. **Technical:**
   - Redis caching
   - Image upload to cloud storage
   - WebSocket for real-time updates
   - PWA capabilities
   - Advanced search (Elasticsearch)

3. **Security:**
   - JWT implementation
   - Password hashing (BCrypt)
   - Rate limiting
   - HTTPS enforcement
   - XSS protection
   - CSRF tokens

---

**Built with ❤️ for Sweet Delights**
