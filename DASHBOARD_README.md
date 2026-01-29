# 📊 Dashboard API - Complete Guide

## Overview

The Dashboard API provides comprehensive analytics and statistics for your Course App. It includes 9 powerful endpoints that give you insights into:

- **Business Metrics**: Revenue, orders, user growth
- **Course Performance**: Popular courses, category statistics
- **User Activity**: Recent orders, reviews, enrollments
- **Instructor Performance**: Top instructors by students and ratings

---

## 🎯 What Can You Build?

With these endpoints, you can build:

1. **Admin Dashboard** - Complete overview of platform metrics
2. **Analytics Dashboard** - Revenue and user growth charts
3. **Course Insights** - Popular courses and category performance
4. **Sales Reports** - Daily, weekly, and monthly sales summaries
5. **User Activity Feed** - Recent orders and reviews

---

## 📍 Base URL

```
http://localhost:3000/api/dashboard
```

---

## 🔥 Most Useful Endpoints

### 1. Complete Dashboard Overview
**Endpoint:** `GET /stats`

**Use Case:** First thing to load on your admin dashboard - gives you everything at a glance.

**Returns:**
- Total courses, users, orders, revenue
- Total enrollments and average rating
- Last 30 days statistics

**Example:**
```typescript
this.http.get('http://localhost:3000/api/dashboard/stats')
  .subscribe(data => {
    this.totalRevenue = data.overview.totalRevenue;
    this.totalUsers = data.overview.totalUsers;
    this.newUsers = data.recentStats.newUsersLast30Days;
  });
```

---

### 2. Revenue Trends
**Endpoint:** `GET /revenue?period=monthly`

**Use Case:** Show revenue charts and trends over time.

**Options:**
- `period=daily` - Last 12 days
- `period=weekly` - Last 12 weeks  
- `period=monthly` - Last 12 months

**Example:**
```typescript
this.http.get('http://localhost:3000/api/dashboard/revenue?period=monthly')
  .subscribe(data => {
    this.createRevenueChart(data.analytics);
  });
```

---

### 3. Sales Summary
**Endpoint:** `GET /sales-summary`

**Use Case:** Show quick sales metrics for different time periods.

**Returns:**
- Today's sales
- Yesterday's sales
- This week's sales
- This month's sales

**Example:**
```typescript
this.http.get('http://localhost:3000/api/dashboard/sales-summary')
  .subscribe(data => {
    this.todayRevenue = data.today.revenue;
    this.weekRevenue = data.thisWeek.revenue;
  });
```

---

### 4. Popular Courses
**Endpoint:** `GET /popular-courses?limit=5`

**Use Case:** Show trending courses, best sellers, or featured courses.

**Example:**
```typescript
this.http.get('http://localhost:3000/api/dashboard/popular-courses?limit=5')
  .subscribe(data => {
    this.topCourses = data;
  });
```

---

## 📊 Creating Charts and Visualizations

### Revenue Chart Example (Chart.js)

```typescript
import { Chart } from 'chart.js';

getRevenueChart() {
  this.http.get('http://localhost:3000/api/dashboard/revenue?period=monthly')
    .subscribe((data: any) => {
      const labels = data.analytics.map(item => 
        `${item._id.year}-${item._id.month}`
      );
      const revenues = data.analytics.map(item => item.revenue);
      
      new Chart('revenueChart', {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{
            label: 'Revenue',
            data: revenues,
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.1
          }]
        }
      });
    });
}
```

### User Growth Chart Example

```typescript
getUserGrowthChart() {
  this.http.get('http://localhost:3000/api/dashboard/user-growth?period=weekly')
    .subscribe((data: any) => {
      const labels = data.growth.map(item => 
        `Week ${item._id.week}`
      );
      const users = data.growth.map(item => item.count);
      
      new Chart('userGrowthChart', {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'New Users',
            data: users,
            backgroundColor: 'rgba(54, 162, 235, 0.5)'
          }]
        }
      });
    });
}
```

---

## 🎨 Angular Integration Examples

### Dashboard Service

```typescript
// services/dashboard.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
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

  getRevenue(period: 'daily' | 'weekly' | 'monthly' = 'monthly'): Observable<any> {
    return this.http.get(`${this.apiUrl}/revenue?period=${period}`);
  }

  getPopularCourses(limit: number = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}/popular-courses?limit=${limit}`);
  }

  getRecentOrders(limit: number = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}/recent-orders?limit=${limit}`);
  }

  getUserGrowth(period: 'daily' | 'weekly' | 'monthly' = 'monthly'): Observable<any> {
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

### Dashboard Component

```typescript
// components/dashboard/dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  stats: any = {};
  salesSummary: any = {};
  popularCourses: any[] = [];
  recentOrders: any[] = [];
  loading = true;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    // Load overview stats
    this.dashboardService.getStats().subscribe(
      data => {
        this.stats = data.data;
      }
    );

    // Load sales summary
    this.dashboardService.getSalesSummary().subscribe(
      data => {
        this.salesSummary = data.data;
      }
    );

    // Load popular courses
    this.dashboardService.getPopularCourses(5).subscribe(
      data => {
        this.popularCourses = data.data;
        this.loading = false;
      }
    );

    // Load recent orders
    this.dashboardService.getRecentOrders(5).subscribe(
      data => {
        this.recentOrders = data.data;
      }
    );
  }

  // Change revenue period
  changeRevenuePeriod(period: 'daily' | 'weekly' | 'monthly') {
    this.dashboardService.getRevenue(period).subscribe(
      data => {
        this.updateRevenueChart(data.data.analytics);
      }
    );
  }

  updateRevenueChart(data: any[]) {
    // Implement chart update logic
    console.log('Updating revenue chart with:', data);
  }
}
```

### Dashboard Template

```html
<!-- dashboard.component.html -->
<div class="dashboard-container">
  <!-- Loading State -->
  <div *ngIf="loading" class="loading">
    <p>Loading dashboard...</p>
  </div>

  <!-- Dashboard Content -->
  <div *ngIf="!loading">
    <!-- Overview Cards -->
    <div class="stats-cards">
      <div class="card">
        <h3>Total Revenue</h3>
        <p class="amount">{{ stats.overview?.totalRevenue | currency }}</p>
        <small>+{{ salesSummary.today?.revenue | currency }} today</small>
      </div>

      <div class="card">
        <h3>Total Users</h3>
        <p class="amount">{{ stats.overview?.totalUsers | number }}</p>
        <small>+{{ stats.recentStats?.newUsersLast30Days }} this month</small>
      </div>

      <div class="card">
        <h3>Total Courses</h3>
        <p class="amount">{{ stats.overview?.totalCourses | number }}</p>
        <small>{{ stats.overview?.totalEnrollments }} enrollments</small>
      </div>

      <div class="card">
        <h3>Average Rating</h3>
        <p class="amount">{{ stats.overview?.averageRating | number:'1.1-1' }} ⭐</p>
        <small>Across all courses</small>
      </div>
    </div>

    <!-- Popular Courses -->
    <div class="popular-courses">
      <h2>Popular Courses</h2>
      <div class="course-list">
        <div *ngFor="let course of popularCourses" class="course-item">
          <img [src]="course.thumbnail" [alt]="course.title">
          <div class="course-info">
            <h4>{{ course.title }}</h4>
            <p>{{ course.students }} students | {{ course.rating }} ⭐</p>
            <p class="price">{{ course.price | currency }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Orders -->
    <div class="recent-orders">
      <h2>Recent Orders</h2>
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>User</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let order of recentOrders">
            <td>{{ order.orderId }}</td>
            <td>{{ order.userId?.firstName }} {{ order.userId?.lastName }}</td>
            <td>{{ order.total | currency }}</td>
            <td>
              <span [class]="'status-' + order.status">
                {{ order.status }}
              </span>
            </td>
            <td>{{ order.createdAt | date:'short' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
```

---

## 🎯 Common Dashboard Layouts

### 1. **Admin Overview Dashboard**
- **Top Row:** 4 stat cards (Revenue, Users, Courses, Rating)
- **Middle:** Revenue chart (line chart)
- **Bottom:** Popular courses + Recent orders (side by side)

### 2. **Analytics Dashboard**
- **Top:** Sales summary (Today, Week, Month)
- **Left:** Revenue trends (line chart)
- **Right:** User growth (bar chart)
- **Bottom:** Category performance

### 3. **Sales Dashboard**
- **Top:** Sales summary cards
- **Middle:** Revenue by period (with period selector)
- **Bottom:** Recent orders table

---

## 💡 Pro Tips

1. **Cache Dashboard Data**: Dashboard stats don't change every second, cache for 5-10 minutes
   ```typescript
   // Use shareReplay from RxJS
   this.stats$ = this.dashboardService.getStats().pipe(
     shareReplay(1)
   );
   ```

2. **Use Async Pipe**: Avoid manual subscriptions in templates
   ```html
   <div *ngIf="stats$ | async as stats">
     {{ stats.overview.totalRevenue }}
   </div>
   ```

3. **Loading States**: Always show loading indicators while fetching data

4. **Error Handling**: Handle errors gracefully
   ```typescript
   .subscribe({
     next: (data) => this.stats = data,
     error: (err) => this.showError('Failed to load stats')
   });
   ```

5. **Responsive Charts**: Make sure charts resize properly on mobile

---

## 🔒 Security Recommendations

Before deploying to production:

1. **Add Authentication**: Protect dashboard routes
   ```typescript
   // In backend routes
   router.get('/stats', authMiddleware, getDashboardStats);
   ```

2. **Role-Based Access**: Only admins should access dashboard
   ```typescript
   router.get('/stats', authMiddleware, adminOnly, getDashboardStats);
   ```

3. **Rate Limiting**: Prevent abuse
   ```typescript
   import rateLimit from 'express-rate-limit';
   
   const dashboardLimiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100 // limit each IP to 100 requests per windowMs
   });
   
   app.use('/api/dashboard', dashboardLimiter);
   ```

---

## 📈 Performance Optimization

1. **Database Indexing**: Ensure proper indexes on date fields
   ```javascript
   // In Order model
   OrderSchema.index({ createdAt: -1, status: 1 });
   ```

2. **Aggregation Pipeline**: Already optimized, but monitor performance

3. **Pagination**: For large datasets, implement pagination

4. **Caching**: Use Redis for frequently accessed data

---

## 🧪 Testing

Import `Dashboard-API.postman_collection.json` into Postman to test all endpoints.

**Quick Test:**
```bash
# Test stats endpoint
curl http://localhost:3000/api/dashboard/stats

# Test revenue with period
curl http://localhost:3000/api/dashboard/revenue?period=monthly

# Test popular courses
curl http://localhost:3000/api/dashboard/popular-courses?limit=5
```

---

## 📚 Additional Resources

- **DASHBOARD_API.md** - Complete API documentation
- **DASHBOARD_QUICK_REF.md** - Quick reference guide
- **Dashboard-API.postman_collection.json** - Postman collection

---

## 🚀 Next Steps

1. Create the Angular dashboard component
2. Add authentication to protect routes
3. Implement charts using Chart.js or similar
4. Style your dashboard with CSS
5. Add real-time updates if needed
6. Deploy to production

---

**Happy Building! 🎉**
