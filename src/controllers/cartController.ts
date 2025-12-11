import { Response } from 'express';
import Cart from '../models/Cart';
import Course from '../models/Course';
import { AuthRequest } from '../middleware/auth';

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
export const getCart = async (req: AuthRequest, res: Response) => {
    try {
        let cart = await Cart.findOne({ userId: req.user._id });

        if (!cart) {
            cart = await Cart.create({ userId: req.user._id, items: [] });
        }

        // Populate course details
        const courseIds = cart.items.map(item => item.courseId);
        const courses = await Course.find({ id: { $in: courseIds }, isActive: true });

        const cartWithCourses = cart.items.map(item => {
            const course = courses.find(c => c.id === item.courseId);
            return {
                course,
                addedAt: item.addedAt
            };
        }).filter(item => item.course); // Filter out courses that are no longer active

        res.json({
            success: true,
            data: cartWithCourses
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
export const addToCart = async (req: AuthRequest, res: Response) => {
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

        let cart = await Cart.findOne({ userId: req.user._id });

        if (!cart) {
            cart = await Cart.create({
                userId: req.user._id,
                items: [{ courseId, addedAt: new Date() }]
            });
        } else {
            // Check if course already in cart
            const existingItem = cart.items.find(item => item.courseId === courseId);
            if (existingItem) {
                return res.status(400).json({
                    success: false,
                    message: 'Course already in cart'
                });
            }

            cart.items.push({ courseId, addedAt: new Date() });
            await cart.save();
        }

        res.status(201).json({
            success: true,
            message: 'Course added to cart',
            data: cart
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:courseId
// @access  Private
export const removeFromCart = async (req: AuthRequest, res: Response) => {
    try {
        const courseId = Number(req.params.courseId);

        const cart = await Cart.findOne({ userId: req.user._id });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart not found'
            });
        }

        cart.items = cart.items.filter(item => item.courseId !== courseId);
        await cart.save();

        res.json({
            success: true,
            message: 'Course removed from cart',
            data: cart
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
export const clearCart = async (req: AuthRequest, res: Response) => {
    try {
        const cart = await Cart.findOne({ userId: req.user._id });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart not found'
            });
        }

        cart.items = [];
        await cart.save();

        res.json({
            success: true,
            message: 'Cart cleared',
            data: cart
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
