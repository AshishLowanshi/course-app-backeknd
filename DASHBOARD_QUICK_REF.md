# Dashboard API - Quick Reference Guide

## 🎯 Quick Overview

The Dashboard API provides 9 powerful endpoints for analytics and statistics. All endpoints are accessible at `/api/dashboard/`.

---

## 📋 Endpoints at a Glance

| # | Endpoint | Purpose | Query Params |
|---|----------|---------|--------------|
| 1 | `GET /stats` | Overall dashboard statistics | None |
| 2 | `GET /revenue` | Revenue analytics | `period` (daily/weekly/monthly) |
| 3 | `GET /popular-courses` | Most popular courses | `limit` (default: 10) |
| 4 | `GET /recent-orders` | Recent order history | `limit` (default: 10) |
| 5 | `GET /user-growth` | User registration growth | `period` (daily/weekly/monthly) |
| 6 | `GET /category-stats` | Course category statistics | None |
| 7 | `GET /top-instructors` | Top performing instructors | `limit` (default: 10) |
| 8 | `GET /recent-reviews` | Recent course reviews | `limit` (default: 10) |
| 9 | `GET /sales-summary` | Sales summary (today/week/month) | None |

---

## 🚀 Quick Start Examples

### 1. Get Dashboard Overview
```bash
curl http://localhost:3000/api/dashboard/stats
```

**Response:** Total courses, users, orders, revenue, enrollments, and recent 30-day stats.

---

### 2. Get Monthly Revenue
```bash
curl http://localhost:3000/api/dashboard/revenue?period=monthly
```

**Response:** Revenue grouped by month for the last 12 months.

---

### 3. Get Top 5 Popular Courses
```bash
curl http://localhost:3000/api/dashboard/popular-courses?limit=5
```

**Response:** Top 5 courses sorted by student enrollment and ratings.

---

### 4. Get Recent Orders
```bash
curl http://localhost:3000/api/dashboard/recent-orders?limit=10
```

**Response:** Last 10 orders with user details.

---

### 5. Get User Growth (Weekly)
```bash
curl http://localhost:3000/api/dashboard/user-growth?period=weekly
```

**Response:** User registration count grouped by week.

---

### 6. Get Category Statistics
```bash
curl http://localhost:3000/api/dashboard/category-stats
```

**Response:** Statistics for each course category (count, students, rating, revenue).

---

### 7. Get Top Instructors
```bash
curl http://localhost:3000/api/dashboard/top-instructors?limit=10
```

**Response:** Top instructors by student count and average rating.

---

### 8. Get Recent Reviews
```bash
curl http://localhost:3000/api/dashboard/recent-reviews?limit=10
```

**Response:** Latest course reviews with user information.

---

### 9. Get Sales Summary
```bash
curl http://localhost:3000/api/dashboard/sales-summary
```

**Response:** Sales breakdown for today, yesterday, this week, and this month.

---

## 💡 Common Use Cases

### Building an Admin Dashboard

```typescript
// Angular Service Example
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private api = 'http://localhost:3000/api/dashboard';

  constructor(private http: HttpClient) {}

  // Get all dashboard data at once
  getDashboardData() {
    return {
      stats: this.http.get(`${this.api}/stats`),
      revenue: this.http.get(`${this.api}/revenue?period=monthly`),
      popularCourses: this.http.get(`${this.api}/popular-courses?limit=5`),
      recentOrders: this.http.get(`${this.api}/recent-orders?limit=5`),
      salesSummary: this.http.get(`${this.api}/sales-summary`)
    };
  }
}
```

---

## 📊 Response Data Structure

### Stats Response
```json
{
  "overview": {
    "totalCourses": number,
    "totalUsers": number,
    "totalRevenue": number,
    "averageRating": number
  },
  "recentStats": {
    "newUsersLast30Days": number,
    "revenueLast30Days": number
  }
}
```

### Revenue Analytics Response
```json
[
  {
    "_id": { "year": 2025, "month": 12 },
    "revenue": number,
    "orders": number,
    "date": "ISO-8601-date"
  }
]
```

### Sales Summary Response
```json
{
  "today": { "revenue": number, "orders": number },
  "yesterday": { "revenue": number, "orders": number },
  "thisWeek": { "revenue": number, "orders": number },
  "thisMonth": { "revenue": number, "orders": number }
}
```

---

## ⚡ Performance Tips

1. **Cache frequently accessed endpoints** like `/stats` and `/popular-courses`
2. **Use appropriate limits** to avoid large payloads (default is 10)
3. **Monitor query performance** on large datasets
4. **Consider adding pagination** for endpoints that may grow large

---

## 🔒 Security Notes

- Currently endpoints are public - add authentication middleware if needed
- Filter sensitive user data before displaying
- Consider adding rate limiting for production
- Implement role-based access (admin-only recommended)

---

## 🎨 Frontend Integration Example

```typescript
// dashboard.component.ts
export class DashboardComponent implements OnInit {
  stats$ = this.dashboardService.getStats();
  revenue$ = this.dashboardService.getRevenue('monthly');
  popularCourses$ = this.dashboardService.getPopularCourses(5);
  
  constructor(private dashboardService: DashboardService) {}
  
  ngOnInit() {
    // Use async pipe in template or subscribe
    this.stats$.subscribe(data => {
      this.displayStats(data);
    });
  }
}
```

```html
<!-- dashboard.component.html -->
<div class="dashboard">
  <div *ngIf="stats$ | async as stats">
    <h2>Total Revenue: {{ stats.data.overview.totalRevenue | currency }}</h2>
    <h3>Total Users: {{ stats.data.overview.totalUsers }}</h3>
  </div>
</div>
```

---

## 📈 Analytics Periods

All time-based analytics support three periods:

| Period | Grouping | Use Case |
|--------|----------|----------|
| `daily` | By day | Detailed short-term analysis |
| `weekly` | By week | Mid-term trends |
| `monthly` | By month | Long-term trends (default) |

---

## ✅ Testing Checklist

- [ ] Test `/stats` endpoint returns correct counts
- [ ] Verify revenue calculations are accurate
- [ ] Check popular courses are sorted correctly
- [ ] Ensure user growth data matches registration dates
- [ ] Validate category stats aggregate properly
- [ ] Test all period options (daily, weekly, monthly)
- [ ] Verify limit parameters work correctly
- [ ] Check error handling for invalid queries

---

## 🔮 Future Enhancements

Consider adding:
- Date range filters
- Export to CSV/PDF
- Real-time updates with WebSockets
- Comparison features (e.g., month-over-month)
- Predictive analytics
- Custom dashboard widgets

---

For detailed documentation, see **DASHBOARD_API.md**  
For testing, import **Dashboard-API.postman_collection.json** into Postman
