import express from 'express';
import {
    getDashboardStats,
    getRevenueAnalytics,
    getPopularCourses,
    getRecentOrders,
    getUserGrowth,
    getCategoryStats,
    getTopInstructors,
    getRecentReviews,
    getSalesSummary
} from '../controllers/dashboardController';

const router = express.Router();

// Dashboard statistics routes
router.get('/stats', getDashboardStats);
router.get('/revenue', getRevenueAnalytics);
router.get('/popular-courses', getPopularCourses);
router.get('/recent-orders', getRecentOrders);
router.get('/user-growth', getUserGrowth);
router.get('/category-stats', getCategoryStats);
router.get('/top-instructors', getTopInstructors);
router.get('/recent-reviews', getRecentReviews);
router.get('/sales-summary', getSalesSummary);

export default router;
