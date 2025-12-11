# 📚 FAQ & Courses API Documentation

## ✅ What's Been Created

### **1. FAQ API** - Complete CRUD Operations
- Get all FAQs
- Filter by category
- Get categories
- Create/Update/Delete (Admin only)

### **2. Courses API** - Already Exists
- Browse all courses
- Search and filter
- Get course details
- Category filtering
- Price range filtering

---

## 🎯 FAQ API Endpoints

### **Public Endpoints:**

#### **1. Get All FAQs**
```http
GET /api/faqs
```

**Query Parameters:**
- `category` (optional) - Filter by category

**Example:**
```bash
# Get all FAQs
curl http://localhost:3000/api/faqs

# Get FAQs by category
curl http://localhost:3000/api/faqs?category=Courses
```

**Response:**
```json
{
  "success": true,
  "count": 18,
  "data": [
    {
      "_id": "...",
      "question": "What is this platform about?",
      "answer": "Our platform is an online learning marketplace...",
      "category": "General",
      "order": 1,
      "isActive": true,
      "createdAt": "2025-12-11T...",
      "updatedAt": "2025-12-11T..."
    }
  ]
}
```

---

#### **2. Get FAQs by Category**
```http
GET /api/faqs/category/:category
```

**Categories:**
- General
- Courses
- Payment
- Account
- Technical
- Other

**Example:**
```bash
curl http://localhost:3000/api/faqs/category/Payment
```

---

#### **3. Get All Categories**
```http
GET /api/faqs/categories
```

**Example:**
```bash
curl http://localhost:3000/api/faqs/categories
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": ["General", "Courses", "Payment", "Account", "Technical"]
}
```

---

### **Admin Endpoints (Requires Authentication):**

#### **4. Create FAQ**
```http
POST /api/faqs
Headers: Authorization: Bearer <token>
```

**Body:**
```json
{
  "question": "How do I contact support?",
  "answer": "You can reach our support team via email at support@example.com",
  "category": "General",
  "order": 10
}
```

---

#### **5. Update FAQ**
```http
PUT /api/faqs/:id
Headers: Authorization: Bearer <token>
```

**Body:**
```json
{
  "question": "Updated question",
  "answer": "Updated answer",
  "category": "Technical"
}
```

---

#### **6. Delete FAQ (Soft Delete)**
```http
DELETE /api/faqs/:id
Headers: Authorization: Bearer <token>
```

---

## 📖 Courses API Endpoints

### **Public Endpoints:**

#### **1. Get All Courses**
```http
GET /api/courses
```

**Query Parameters:**
- `category` - Filter by category
- `level` - Filter by level (Beginner, Intermediate, Advanced)
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `search` - Search in title and description
- `sort` - Sort by (price, rating, students, createdAt)

**Examples:**
```bash
# Get all courses
curl http://localhost:3000/api/courses

# Filter by category
curl http://localhost:3000/api/courses?category=Programming

# Search courses
curl http://localhost:3000/api/courses?search=Python

# Filter by price range
curl http://localhost:3000/api/courses?minPrice=0&maxPrice=50

# Sort by rating
curl http://localhost:3000/api/courses?sort=rating

# Combine filters
curl "http://localhost:3000/api/courses?category=Programming&level=Beginner&sort=price"
```

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "_id": "...",
      "title": "Python for Beginners",
      "description": "Learn Python from scratch",
      "instructor": "John Doe",
      "price": 49.99,
      "rating": 4.8,
      "students": 1500,
      "category": "Programming",
      "level": "Beginner",
      "thumbnail": "...",
      "duration": "10 hours",
      "isActive": true
    }
  ]
}
```

---

#### **2. Get Single Course**
```http
GET /api/courses/:id
```

**Example:**
```bash
curl http://localhost:3000/api/courses/123
```

---

#### **3. Get Course Categories**
```http
GET /api/courses/categories
```

**Example:**
```bash
curl http://localhost:3000/api/courses/categories
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": ["Programming", "Design", "Business", "Marketing", "Data Science"]
}
```

---

## 🧪 Testing the APIs

### **Test FAQ API:**

```bash
# 1. Get all FAQs
curl http://localhost:3000/api/faqs

# 2. Get Payment FAQs
curl http://localhost:3000/api/faqs/category/Payment

# 3. Get all categories
curl http://localhost:3000/api/faqs/categories
```

### **Test Courses API:**

```bash
# 1. Get all courses
curl http://localhost:3000/api/courses

# 2. Search for Python courses
curl http://localhost:3000/api/courses?search=Python

# 3. Get beginner courses
curl http://localhost:3000/api/courses?level=Beginner

# 4. Get courses under $50
curl http://localhost:3000/api/courses?maxPrice=50
```

---

## 📊 Available FAQ Categories

1. **General** - Platform overview, getting started
2. **Courses** - Enrollment, access, certificates
3. **Payment** - Payment methods, refunds, discounts
4. **Account** - Password reset, email change, account deletion
5. **Technical** - System requirements, video playback, downloads

---

## 🎯 Integration with Frontend

### **Angular Service Example:**

```typescript
// faq.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FaqService {
  private apiUrl = 'http://localhost:3000/api/faqs';

  constructor(private http: HttpClient) {}

  getAllFAQs(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getFAQsByCategory(category: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/category/${category}`);
  }

  getCategories(): Observable<any> {
    return this.http.get(`${this.apiUrl}/categories`);
  }
}
```

### **Usage in Component:**

```typescript
export class FaqComponent implements OnInit {
  faqs: any[] = [];
  categories: string[] = [];
  selectedCategory: string = '';

  constructor(private faqService: FaqService) {}

  ngOnInit() {
    this.loadFAQs();
    this.loadCategories();
  }

  loadFAQs() {
    this.faqService.getAllFAQs().subscribe(response => {
      this.faqs = response.data;
    });
  }

  loadCategories() {
    this.faqService.getCategories().subscribe(response => {
      this.categories = response.data;
    });
  }

  filterByCategory(category: string) {
    this.faqService.getFAQsByCategory(category).subscribe(response => {
      this.faqs = response.data;
    });
  }
}
```

---

## 📝 Seeded FAQ Data

**18 FAQs** have been seeded across 5 categories:

- **General:** 3 FAQs
- **Courses:** 5 FAQs
- **Payment:** 4 FAQs
- **Account:** 3 FAQs
- **Technical:** 3 FAQs

---

## 🚀 Quick Start

### **1. Seed FAQs:**
```bash
cd backend
npm run seed:faqs
```

### **2. Test FAQ API:**
```bash
curl http://localhost:3000/api/faqs
```

### **3. Test Courses API:**
```bash
curl http://localhost:3000/api/courses
```

---

## ✅ Summary

You now have:
- ✅ **FAQ API** - Complete CRUD with 18 seeded FAQs
- ✅ **Courses API** - Already functional with filtering
- ✅ **Category Filtering** - For both FAQs and Courses
- ✅ **Search Functionality** - For courses
- ✅ **Admin Controls** - For managing FAQs

**All APIs are ready to use!** 🎉
