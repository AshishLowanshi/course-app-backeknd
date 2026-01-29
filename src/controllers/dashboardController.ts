import { Request, Response } from 'express';
import Course from '../models/Course';
import User from '../models/User';
import Order from '../models/Order';
import Review from '../models/Review';
import mongoose from 'mongoose';

/**
 * @desc    Get dashboard statistics
 * @route   GET /api/dashboard/stats
 * @access  Public (or Protected - add auth middleware if needed)
 */
export const getDashboardStats = async (req: Request, res: Response) => {
    try {
        // Get total counts
        const totalCourses = await Course.countDocuments({ isActive: true });
        const totalUsers = await User.countDocuments();
        const totalOrders = await Order.countDocuments();
        const totalRevenue = await Order.aggregate([
            { $match: { status: 'completed' } },
            { $group: { _id: null, total: { $sum: '$total' } } }
        ]);

        // Get recent statistics (last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const newUsersLast30Days = await User.countDocuments({
            createdAt: { $gte: thirtyDaysAgo }
        });

        const newOrdersLast30Days = await Order.countDocuments({
            createdAt: { $gte: thirtyDaysAgo }
        });

        const revenueLast30Days = await Order.aggregate([
            {
                $match: {
                    status: 'completed',
                    createdAt: { $gte: thirtyDaysAgo }
                }
            },
            { $group: { _id: null, total: { $sum: '$total' } } }
        ]);

        // Average course rating
        const averageRating = await Course.aggregate([
            { $match: { isActive: true } },
            { $group: { _id: null, avgRating: { $avg: '$rating' } } }
        ]);

        // Total enrolled students across all courses
        const totalEnrollments = await Course.aggregate([
            { $match: { isActive: true } },
            { $group: { _id: null, total: { $sum: '$students' } } }
        ]);

        res.json({
            success: true,
            data: {
                overview: {
                    totalCourses,
                    totalUsers,
                    totalOrders,
                    totalRevenue: totalRevenue[0]?.total || 0,
                    totalEnrollments: totalEnrollments[0]?.total || 0,
                    averageRating: averageRating[0]?.avgRating || 0
                },
                recentStats: {
                    newUsersLast30Days,
                    newOrdersLast30Days,
                    revenueLast30Days: revenueLast30Days[0]?.total || 0
                }
            }
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching dashboard statistics',
            error: error.message
        });
    }
};

/**
 * @desc    Get revenue analytics
 * @route   GET /api/dashboard/revenue
 * @access  Public (or Protected - add auth middleware if needed)
 */
export const getRevenueAnalytics = async (req: Request, res: Response) => {
    try {
        const { period = 'monthly' } = req.query;

        let groupBy: any;
        let dateFormat: string;

        switch (period) {
            case 'daily':
                groupBy = {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' },
                    day: { $dayOfMonth: '$createdAt' }
                };
                dateFormat = '%Y-%m-%d';
                break;
            case 'weekly':
                groupBy = {
                    year: { $year: '$createdAt' },
                    week: { $week: '$createdAt' }
                };
                dateFormat = '%Y-W%V';
                break;
            case 'monthly':
            default:
                groupBy = {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' }
                };
                dateFormat = '%Y-%m';
                break;
        }

        const revenueData = await Order.aggregate([
            { $match: { status: 'completed' } },
            {
                $group: {
                    _id: groupBy,
                    revenue: { $sum: '$total' },
                    orders: { $sum: 1 },
                    date: { $first: '$createdAt' }
                }
            },
            { $sort: { '_id.year': -1, '_id.month': -1, '_id.day': -1 } },
            { $limit: 12 }
        ]);

        res.json({
            success: true,
            data: {
                period,
                analytics: revenueData
            }
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching revenue analytics',
            error: error.message
        });
    }
};

/**
 * @desc    Get popular courses
 * @route   GET /api/dashboard/popular-courses
 * @access  Public
 */
export const getPopularCourses = async (req: Request, res: Response) => {
    try {
        const { limit = 10 } = req.query;

        const popularCourses = await Course.find({ isActive: true })
            .sort({ students: -1, rating: -1 })
            .limit(Number(limit))
            .select('id title students rating reviewCount price thumbnail category');

        res.json({
            success: true,
            data: popularCourses
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching popular courses',
            error: error.message
        });
    }
};

/**
 * @desc    Get recent orders
 * @route   GET /api/dashboard/recent-orders
 * @access  Public (or Protected - add auth middleware if needed)
 */
export const getRecentOrders = async (req: Request, res: Response) => {
    try {
        const { limit = 10 } = req.query;

        const recentOrders = await Order.find()
            .populate('userId', 'firstName lastName email')
            .sort({ createdAt: -1 })
            .limit(Number(limit))
            .select('orderId total status createdAt items');

        res.json({
            success: true,
            data: recentOrders
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching recent orders',
            error: error.message
        });
    }
};

/**
 * @desc    Get user growth analytics
 * @route   GET /api/dashboard/user-growth
 * @access  Public (or Protected - add auth middleware if needed)
 */
export const getUserGrowth = async (req: Request, res: Response) => {
    try {
        const { period = 'monthly' } = req.query;

        let groupBy: any;

        switch (period) {
            case 'daily':
                groupBy = {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' },
                    day: { $dayOfMonth: '$createdAt' }
                };
                break;
            case 'weekly':
                groupBy = {
                    year: { $year: '$createdAt' },
                    week: { $week: '$createdAt' }
                };
                break;
            case 'monthly':
            default:
                groupBy = {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' }
                };
                break;
        }

        const userGrowth = await User.aggregate([
            {
                $group: {
                    _id: groupBy,
                    count: { $sum: 1 },
                    date: { $first: '$createdAt' }
                }
            },
            { $sort: { '_id.year': -1, '_id.month': -1 } },
            { $limit: 12 }
        ]);

        res.json({
            success: true,
            data: {
                period,
                growth: userGrowth
            }
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching user growth data',
            error: error.message
        });
    }
};

/**
 * @desc    Get course categories statistics
 * @route   GET /api/dashboard/category-stats
 * @access  Public
 */
export const getCategoryStats = async (req: Request, res: Response) => {
    try {
        const categoryStats = await Course.aggregate([
            { $match: { isActive: true } },
            {
                $group: {
                    _id: '$category',
                    count: { $sum: 1 },
                    totalStudents: { $sum: '$students' },
                    avgRating: { $avg: '$rating' },
                    totalRevenue: { $sum: '$price' }
                }
            },
            { $sort: { count: -1 } }
        ]);

        res.json({
            success: true,
            data: categoryStats
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching category statistics',
            error: error.message
        });
    }
};

/**
 * @desc    Get top instructors
 * @route   GET /api/dashboard/top-instructors
 * @access  Public
 */
export const getTopInstructors = async (req: Request, res: Response) => {
    try {
        const { limit = 10 } = req.query;

        const topInstructors = await Course.aggregate([
            { $match: { isActive: true, 'instructor.name': { $exists: true } } },
            {
                $group: {
                    _id: '$instructor.name',
                    instructor: { $first: '$instructor' },
                    totalCourses: { $sum: 1 },
                    totalStudents: { $sum: '$students' },
                    avgRating: { $avg: '$rating' }
                }
            },
            { $sort: { totalStudents: -1, avgRating: -1 } },
            { $limit: Number(limit) }
        ]);

        res.json({
            success: true,
            data: topInstructors
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching top instructors',
            error: error.message
        });
    }
};

/**
 * @desc    Get recent reviews
 * @route   GET /api/dashboard/recent-reviews
 * @access  Public
 */
export const getRecentReviews = async (req: Request, res: Response) => {
    try {
        const { limit = 10 } = req.query;

        const recentReviews = await Review.find()
            .populate('userId', 'firstName lastName avatar')
            .sort({ createdAt: -1 })
            .limit(Number(limit))
            .select('courseId rating comment createdAt');

        res.json({
            success: true,
            data: recentReviews
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching recent reviews',
            error: error.message
        });
    }
};

/**
 * @desc    Get sales summary
 * @route   GET /api/dashboard/sales-summary
 * @access  Public (or Protected - add auth middleware if needed)
 */
export const getSalesSummary = async (req: Request, res: Response) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        const thisWeekStart = new Date(today);
        thisWeekStart.setDate(today.getDate() - today.getDay());

        const thisMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);

        // Today's sales
        const todaySales = await Order.aggregate([
            { $match: { status: 'completed', createdAt: { $gte: today } } },
            { $group: { _id: null, revenue: { $sum: '$total' }, count: { $sum: 1 } } }
        ]);

        // Yesterday's sales
        const yesterdaySales = await Order.aggregate([
            { $match: { status: 'completed', createdAt: { $gte: yesterday, $lt: today } } },
            { $group: { _id: null, revenue: { $sum: '$total' }, count: { $sum: 1 } } }
        ]);

        // This week's sales
        const thisWeekSales = await Order.aggregate([
            { $match: { status: 'completed', createdAt: { $gte: thisWeekStart } } },
            { $group: { _id: null, revenue: { $sum: '$total' }, count: { $sum: 1 } } }
        ]);

        // This month's sales
        const thisMonthSales = await Order.aggregate([
            { $match: { status: 'completed', createdAt: { $gte: thisMonthStart } } },
            { $group: { _id: null, revenue: { $sum: '$total' }, count: { $sum: 1 } } }
        ]);

        res.json({
            success: true,
            data: {
                today: {
                    revenue: todaySales[0]?.revenue || 0,
                    orders: todaySales[0]?.count || 0
                },
                yesterday: {
                    revenue: yesterdaySales[0]?.revenue || 0,
                    orders: yesterdaySales[0]?.count || 0
                },
                thisWeek: {
                    revenue: thisWeekSales[0]?.revenue || 0,
                    orders: thisWeekSales[0]?.count || 0
                },
                thisMonth: {
                    revenue: thisMonthSales[0]?.revenue || 0,
                    orders: thisMonthSales[0]?.count || 0
                }
            }
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: 'Error fetching sales summary',
            error: error.message
        });
    }
};
