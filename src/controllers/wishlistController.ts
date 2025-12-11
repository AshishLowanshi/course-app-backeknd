import { Response } from 'express';
import Wishlist from '../models/Wishlist';
import Course from '../models/Course';
import { AuthRequest } from '../middleware/auth';

// @desc    Get user wishlist
// @route   GET /api/wishlist
// @access  Private
export const getWishlist = async (req: AuthRequest, res: Response) => {
    try {
        let wishlist = await Wishlist.findOne({ userId: req.user._id });

        if (!wishlist) {
            wishlist = await Wishlist.create({ userId: req.user._id, items: [] });
        }

        // Populate course details
        const courseIds = wishlist.items.map(item => item.courseId);
        const courses = await Course.find({ id: { $in: courseIds }, isActive: true });

        const wishlistWithCourses = wishlist.items.map(item => {
            const course = courses.find(c => c.id === item.courseId);
            return {
                course,
                addedAt: item.addedAt
            };
        }).filter(item => item.course);

        res.json({
            success: true,
            data: wishlistWithCourses
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Add item to wishlist
// @route   POST /api/wishlist
// @access  Private
export const addToWishlist = async (req: AuthRequest, res: Response) => {
    try {
        const { courseId } = req.body;

        if (!courseId) {
            return res.status(400).json({
                success: false,
                message: 'Course ID is required'
            });
        }

        // Check if course exists
        const course = await Course.findOne({ id: courseId, isActive: true });
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        let wishlist = await Wishlist.findOne({ userId: req.user._id });

        if (!wishlist) {
            wishlist = await Wishlist.create({
                userId: req.user._id,
                items: [{ courseId, addedAt: new Date() }]
            });
        } else {
            // Check if course already in wishlist
            const existingItem = wishlist.items.find(item => item.courseId === courseId);
            if (existingItem) {
                return res.status(400).json({
                    success: false,
                    message: 'Course already in wishlist'
                });
            }

            wishlist.items.push({ courseId, addedAt: new Date() });
            await wishlist.save();
        }

        res.status(201).json({
            success: true,
            message: 'Course added to wishlist',
            data: wishlist
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Remove item from wishlist
// @route   DELETE /api/wishlist/:courseId
// @access  Private
export const removeFromWishlist = async (req: AuthRequest, res: Response) => {
    try {
        const courseId = Number(req.params.courseId);

        const wishlist = await Wishlist.findOne({ userId: req.user._id });

        if (!wishlist) {
            return res.status(404).json({
                success: false,
                message: 'Wishlist not found'
            });
        }

        wishlist.items = wishlist.items.filter(item => item.courseId !== courseId);
        await wishlist.save();

        res.json({
            success: true,
            message: 'Course removed from wishlist',
            data: wishlist
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
