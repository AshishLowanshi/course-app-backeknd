# Course App Backend API

A comprehensive RESTful API for a course learning platform built with Node.js, Express, TypeScript, and MongoDB.

## 🚀 Features

- **Authentication & Authorization**
  - JWT-based authentication
  - Role-based access control (User, Instructor, Admin)
  - Secure password hashing with bcrypt

- **Course Management**
  - CRUD operations for courses
  - Advanced filtering (category, level, price range)
  - Full-text search
  - Multiple sorting options

- **Shopping Features**
  - Shopping cart management
  - Wishlist functionality
  - Order processing
  - Course enrollment tracking

- **Reviews & Ratings**
  - Course reviews with ratings
  - Verified purchase badges
  - Helpful review marking
  - Automatic rating calculation

- **Notifications**
  - User notifications system
  - Read/unread status tracking
  - System-generated notifications

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and configure your environment variables:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/course-app
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRE=7d
   CORS_ORIGIN=http://localhost:4200
   ```

4. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running on your system
   mongod
   ```

5. **Seed the database** (Optional)
   ```bash
   npm run seed
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

The API will be running at `http://localhost:3000`

## 📚 API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user profile | Private |
| PUT | `/api/auth/profile` | Update user profile | Private |

### Courses

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/courses` | Get all courses (with filters) | Public |
| GET | `/api/courses/categories` | Get all categories | Public |
| GET | `/api/courses/:id` | Get single course | Public |
| POST | `/api/courses` | Create a course | Admin |
| PUT | `/api/courses/:id` | Update a course | Admin |
| DELETE | `/api/courses/:id` | Delete a course | Admin |

**Query Parameters for GET /api/courses:**
- `category` - Filter by category
- `level` - Filter by level (Beginner, Intermediate, Advanced)
- `search` - Full-text search
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `sort` - Sort by (price-asc, price-desc, rating, popular)

### Cart

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/cart` | Get user cart | Private |
| POST | `/api/cart` | Add item to cart | Private |
| DELETE | `/api/cart/:courseId` | Remove item from cart | Private |
| DELETE | `/api/cart` | Clear cart | Private |

### Wishlist

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/wishlist` | Get user wishlist | Private |
| POST | `/api/wishlist` | Add item to wishlist | Private |
| DELETE | `/api/wishlist/:courseId` | Remove item from wishlist | Private |

### Reviews

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/reviews/:courseId` | Get course reviews | Public |
| POST | `/api/reviews` | Create a review | Private |
| PUT | `/api/reviews/:id` | Update a review | Private |
| DELETE | `/api/reviews/:id` | Delete a review | Private |
| PUT | `/api/reviews/:id/helpful` | Mark review as helpful | Private |

### Orders

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/orders` | Create an order | Private |
| GET | `/api/orders` | Get user orders | Private |
| GET | `/api/orders/:id` | Get single order | Private |
| GET | `/api/orders/admin/all` | Get all orders | Admin |

### Notifications

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/notifications` | Get user notifications | Private |
| PUT | `/api/notifications/:id/read` | Mark as read | Private |
| PUT | `/api/notifications/read-all` | Mark all as read | Private |
| DELETE | `/api/notifications/:id` | Delete notification | Private |
| POST | `/api/notifications` | Create notification | Admin |

## 📝 Request/Response Examples

### Register User

**Request:**
```json
POST /api/auth/register
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Get Courses with Filters

**Request:**
```
GET /api/courses?category=Programming&level=Beginner&sort=price-asc
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "id": 1,
      "title": "Python for Beginners",
      "price": 799,
      "level": "Beginner",
      "category": "Programming",
      ...
    }
  ]
}
```

### Add to Cart

**Request:**
```json
POST /api/cart
Authorization: Bearer <token>
{
  "courseId": 1
}
```

**Response:**
```json
{
  "success": true,
  "message": "Course added to cart",
  "data": { ... }
}
```

## 🔒 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 🏗️ Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts          # Database configuration
│   ├── controllers/
│   │   ├── authController.ts    # Authentication logic
│   │   ├── courseController.ts  # Course management
│   │   ├── cartController.ts    # Cart operations
│   │   ├── wishlistController.ts
│   │   ├── reviewController.ts
│   │   ├── orderController.ts
│   │   └── notificationController.ts
│   ├── middleware/
│   │   ├── auth.ts              # JWT authentication
│   │   └── errorHandler.ts     # Error handling
│   ├── models/
│   │   ├── User.ts
│   │   ├── Course.ts
│   │   ├── Cart.ts
│   │   ├── Wishlist.ts
│   │   ├── Review.ts
│   │   ├── Order.ts
│   │   └── Notification.ts
│   ├── routes/
│   │   ├── authRoutes.ts
│   │   ├── courseRoutes.ts
│   │   ├── cartRoutes.ts
│   │   ├── wishlistRoutes.ts
│   │   ├── reviewRoutes.ts
│   │   ├── orderRoutes.ts
│   │   └── notificationRoutes.ts
│   ├── utils/
│   │   └── generateToken.ts     # JWT token generation
│   ├── server.ts                # Express app setup
│   └── seed.ts                  # Database seeding
├── .env                         # Environment variables
├── .env.example                 # Environment template
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🧪 Available Scripts

```bash
# Development
npm run dev          # Start development server with hot reload

# Production
npm run build        # Compile TypeScript to JavaScript
npm start            # Start production server

# Database
npm run seed         # Seed database with sample data

# Testing
npm test             # Run tests (not implemented yet)
```

## 🌐 CORS Configuration

The API is configured to accept requests from `http://localhost:4200` by default. Update the `CORS_ORIGIN` environment variable to change this.

## 📊 Database Models

### User
- firstName, lastName, email, password
- enrolledCourses, completedCourses
- role (user, instructor, admin)

### Course
- title, subtitle, description
- price, strikePrice, discountLabel
- rating, reviewCount, students
- level, category, duration
- instructor, curriculum, whatYouLearn

### Cart & Wishlist
- userId reference
- Array of course items with timestamps

### Review
- courseId, userId
- rating (1-5), comment
- helpful count, verified status

### Order
- orderId, userId
- items, total, status
- paymentMethod, paymentId

### Notification
- userId, type, title, message
- read status, actionUrl

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- Input validation
- MongoDB injection prevention
- CORS protection

## 🚧 Future Enhancements

- [ ] Payment gateway integration (Razorpay/Stripe)
- [ ] Email notifications
- [ ] File upload for course thumbnails
- [ ] Video streaming integration
- [ ] Real-time notifications with Socket.io
- [ ] Rate limiting
- [ ] API documentation with Swagger
- [ ] Unit and integration tests
- [ ] Caching with Redis
- [ ] Logging with Winston

## 📄 License

ISC

## 👨‍💻 Author

Your Name

---

**Happy Coding! 🎉**
