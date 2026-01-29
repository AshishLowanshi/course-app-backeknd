# Dashboard API Documentation

This document provides detailed information about the Dashboard API endpoints for analytics and statistics.

## Base URL
```
http://localhost:3000/api/dashboard
```

## Endpoints Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/stats` | Get overall dashboard statistics |
| GET | `/revenue` | Get revenue analytics with time periods |
| GET | `/popular-courses` | Get most popular courses |
| GET | `/recent-orders` | Get recent orders |
| GET | `/user-growth` | Get user growth analytics |
| GET | `/category-stats` | Get course category statistics |
| GET | `/top-instructors` | Get top performing instructors |
| GET | `/recent-reviews` | Get recent course reviews |
| GET | `/sales-summary` | Get sales summary (today, week, month) |

---

## 1. Get Dashboard Statistics

Get comprehensive overview statistics for the dashboard.

### Request
```http
GET /api/dashboard/stats
```

### Response
```json
{
  "success": true,
  "data": {
    "overview": {
      "totalCourses": 50,
      "totalUsers": 1200,
      "totalOrders": 450,
      "totalRevenue": 125000,
      "totalEnrollments": 3500,
      "averageRating": 4.5
    },
    "recentStats": {
      "newUsersLast30Days": 85,
      "newOrdersLast30Days": 120,
      "revenueLast30Days": 35000
    }
  }
}
```

---

## 2. Get Revenue Analytics

Get revenue data grouped by time period.

### Request
```http
GET /api/dashboard/revenue?period=monthly
```

### Query Parameters
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| period | string | monthly | Time period: 'daily', 'weekly', or 'monthly' |

### Response
```json
{
  "success": true,
  "data": {
    "period": "monthly",
    "analytics": [
      {
        "_id": {
          "year": 2025,
          "month": 12
        },
        "revenue": 45000,
        "orders": 150,
        "date": "2025-12-01T00:00:00.000Z"
      },
      {
        "_id": {
          "year": 2025,
          "month": 11
        },
        "revenue": 38000,
        "orders": 125,
        "date": "2025-11-01T00:00:00.000Z"
      }
    ]
  }
}
```

---

## 3. Get Popular Courses

Get the most popular courses based on student enrollment and ratings.

### Request
```http
GET /api/dashboard/popular-courses?limit=10
```

### Query Parameters
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| limit | number | 10 | Number of courses to return |

### Response
```json
{
  "success": true,
  "data": [
    {
      "_id": "64abc123...",
      "id": 1,
      "title": "Complete Web Development Bootcamp",
      "students": 5420,
      "rating": 4.8,
      "reviewCount": 1250,
      "price": 899,
      "thumbnail": "https://example.com/thumb.jpg",
      "category": "Web Development"
    }
  ]
}
```

---

## 4. Get Recent Orders

Get recent orders with user information.

### Request
```http
GET /api/dashboard/recent-orders?limit=10
```

### Query Parameters
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| limit | number | 10 | Number of orders to return |

### Response
```json
{
  "success": true,
  "data": [
    {
      "_id": "64abc123...",
      "orderId": "ORD-2025-001",
      "userId": {
        "_id": "64def456...",
        "firstName": "John",
        "lastName": "Doe",
        "email": "john@example.com"
      },
      "total": 1899,
      "status": "completed",
      "items": [
        {
          "courseId": 1,
          "price": 899
        },
        {
          "courseId": 5,
          "price": 1000
        }
      ],
      "createdAt": "2025-12-17T05:30:00.000Z"
    }
  ]
}
```

---

## 5. Get User Growth

Get user registration growth analytics over time.

### Request
```http
GET /api/dashboard/user-growth?period=monthly
```

### Query Parameters
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| period | string | monthly | Time period: 'daily', 'weekly', or 'monthly' |

### Response
```json
{
  "success": true,
  "data": {
    "period": "monthly",
    "growth": [
      {
        "_id": {
          "year": 2025,
          "month": 12
        },
        "count": 85,
        "date": "2025-12-01T00:00:00.000Z"
      },
      {
        "_id": {
          "year": 2025,
          "month": 11
        },
        "count": 72,
        "date": "2025-11-01T00:00:00.000Z"
      }
    ]
  }
}
```

---

## 6. Get Category Statistics

Get statistics for each course category.

### Request
```http
GET /api/dashboard/category-stats
```

### Response
```json
{
  "success": true,
  "data": [
    {
      "_id": "Web Development",
      "count": 15,
      "totalStudents": 8500,
      "avgRating": 4.6,
      "totalRevenue": 13485
    },
    {
      "_id": "Data Science",
      "count": 12,
      "totalStudents": 6200,
      "avgRating": 4.7,
      "totalRevenue": 10788
    }
  ]
}
```

---

## 7. Get Top Instructors

Get top performing instructors based on student count and ratings.

### Request
```http
GET /api/dashboard/top-instructors?limit=10
```

### Query Parameters
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| limit | number | 10 | Number of instructors to return |

### Response
```json
{
  "success": true,
  "data": [
    {
      "_id": "Dr. Angela Yu",
      "instructor": {
        "name": "Dr. Angela Yu",
        "title": "Lead Instructor",
        "avatar": "https://example.com/avatar.jpg"
      },
      "totalCourses": 8,
      "totalStudents": 12500,
      "avgRating": 4.8
    },
    {
      "_id": "Maximilian Schwarzmüller",
      "instructor": {
        "name": "Maximilian Schwarzmüller",
        "title": "Senior Developer",
        "avatar": "https://example.com/avatar2.jpg"
      },
      "totalCourses": 12,
      "totalStudents": 11200,
      "avgRating": 4.7
    }
  ]
}
```

---

## 8. Get Recent Reviews

Get recent course reviews from users.

### Request
```http
GET /api/dashboard/recent-reviews?limit=10
```

### Query Parameters
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| limit | number | 10 | Number of reviews to return |

### Response
```json
{
  "success": true,
  "data": [
    {
      "_id": "64abc123...",
      "courseId": 1,
      "userId": {
        "_id": "64def456...",
        "firstName": "John",
        "lastName": "Doe",
        "avatar": "https://example.com/avatar.jpg"
      },
      "rating": 5,
      "comment": "Excellent course! Learned a lot.",
      "createdAt": "2025-12-17T05:30:00.000Z"
    }
  ]
}
```

---

## 9. Get Sales Summary

Get sales summary for today, yesterday, this week, and this month.

### Request
```http
GET /api/dashboard/sales-summary
```

### Response
```json
{
  "success": true,
  "data": {
    "today": {
      "revenue": 5400,
      "orders": 6
    },
    "yesterday": {
      "revenue": 4200,
      "orders": 5
    },
    "thisWeek": {
      "revenue": 28000,
      "orders": 32
    },
    "thisMonth": {
      "revenue": 125000,
      "orders": 145
    }
  }
}
```

---

## Error Responses

All endpoints may return the following error format:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

### Common HTTP Status Codes
- `200` - Success
- `400` - Bad Request
- `500` - Internal Server Error

---

## Usage Examples

### JavaScript (Fetch API)
```javascript
// Get dashboard statistics
const getStats = async () => {
  try {
    const response = await fetch('http://localhost:3000/api/dashboard/stats');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
};

// Get revenue analytics with monthly period
const getRevenue = async () => {
  try {
    const response = await fetch('http://localhost:3000/api/dashboard/revenue?period=monthly');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
};

// Get popular courses (limit 5)
const getPopularCourses = async () => {
  try {
    const response = await fetch('http://localhost:3000/api/dashboard/popular-courses?limit=5');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### Angular (HttpClient)
```typescript
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:3000/api/dashboard';

  constructor(private http: HttpClient) {}

  getStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stats`);
  }

  getRevenue(period: string = 'monthly'): Observable<any> {
    return this.http.get(`${this.apiUrl}/revenue?period=${period}`);
  }

  getPopularCourses(limit: number = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}/popular-courses?limit=${limit}`);
  }

  getRecentOrders(limit: number = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}/recent-orders?limit=${limit}`);
  }

  getUserGrowth(period: string = 'monthly'): Observable<any> {
    return this.http.get(`${this.apiUrl}/user-growth?period=${period}`);
  }

  getCategoryStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/category-stats`);
  }

  getTopInstructors(limit: number = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}/top-instructors?limit=${limit}`);
  }

  getRecentReviews(limit: number = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}/recent-reviews?limit=${limit}`);
  }

  getSalesSummary(): Observable<any> {
    return this.http.get(`${this.apiUrl}/sales-summary`);
  }
}
```

---

## Notes

1. **Authentication**: Currently, these endpoints are public. You may want to add authentication middleware to protect sensitive data.

2. **Performance**: The analytics queries use MongoDB aggregation pipeline, which is optimized for large datasets.

3. **Caching**: Consider implementing caching for frequently accessed endpoints like `stats` and `popular-courses` to improve performance.

4. **Rate Limiting**: Consider adding rate limiting to prevent abuse of these endpoints.

5. **Data Privacy**: Ensure that sensitive user information is properly filtered before sending responses, especially for the `recent-orders` endpoint.

---

## Future Enhancements

- [ ] Add date range filters to all analytics endpoints
- [ ] Implement real-time updates using WebSockets
- [ ] Add export functionality (CSV, PDF)
- [ ] Add more granular filters (by category, instructor, etc.)
- [ ] Implement comparison features (e.g., compare this month vs last month)
- [ ] Add predictive analytics and trends
