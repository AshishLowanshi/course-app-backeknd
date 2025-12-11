# 🚀 Quick Start Guide - Course App Backend API

## Step 1: Install MongoDB

### Windows:
1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install and run MongoDB as a service
3. Or run manually: `mongod --dbpath C:\data\db`

### macOS (using Homebrew):
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux (Ubuntu):
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

## Step 2: Install Dependencies

```bash
cd backend
npm install
```

## Step 3: Configure Environment

The `.env` file is already created with default values. You can modify it if needed:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/course-app
JWT_SECRET=course-app-secret-key-2024-change-in-production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:4200
```

## Step 4: Seed the Database (Optional but Recommended)

```bash
npm run seed
```

This will populate your database with sample courses.

## Step 5: Start the Server

### Development Mode (with hot reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm run build
npm start
```

## Step 6: Test the API

### Option 1: Using Browser
Visit http://localhost:3000 to see the welcome message

### Option 2: Using Postman
1. Import the `Course-App-API.postman_collection.json` file into Postman
2. Set the `baseUrl` variable to `http://localhost:3000/api`
3. Start testing the endpoints!

### Option 3: Using cURL

**Health Check:**
```bash
curl http://localhost:3000/health
```

**Register a User:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Get All Courses:**
```bash
curl http://localhost:3000/api/courses
```

## 🎯 Next Steps

1. **Connect Angular Frontend:**
   - Update your Angular services to point to `http://localhost:3000/api`
   - Use the JWT token from login response for authenticated requests

2. **Create Admin User:**
   - Register a user
   - Manually update the user's role to 'admin' in MongoDB:
     ```javascript
     db.users.updateOne(
       { email: "admin@example.com" },
       { $set: { role: "admin" } }
     )
     ```

3. **Test All Features:**
   - Register and login
   - Browse courses
   - Add courses to cart
   - Create an order
   - Write reviews
   - Check notifications

## 📊 Verify MongoDB Connection

### Using MongoDB Compass:
1. Download MongoDB Compass
2. Connect to `mongodb://localhost:27017`
3. View the `course-app` database

### Using MongoDB Shell:
```bash
mongosh
use course-app
db.courses.find()
db.users.find()
```

## 🔧 Troubleshooting

### MongoDB Connection Error:
- Ensure MongoDB is running: `mongod` or check Windows Services
- Verify connection string in `.env`

### Port Already in Use:
- Change PORT in `.env` to another port (e.g., 3001)
- Or kill the process using port 3000

### TypeScript Errors:
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then `npm install`

## 📱 Integration with Angular Frontend

Update your Angular environment file:

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

Create an HTTP interceptor for JWT tokens:

```typescript
// src/app/interceptors/auth.interceptor.ts
import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const token = localStorage.getItem('authToken');
    
    if (token) {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }
    
    return next.handle(req);
  }
}
```

## 🎉 You're All Set!

Your backend API is now running and ready to serve your Angular frontend!

**API Base URL:** http://localhost:3000/api
**Health Check:** http://localhost:3000/health
**Documentation:** See README.md for detailed API documentation

---

**Need Help?** Check the main README.md for detailed documentation.
