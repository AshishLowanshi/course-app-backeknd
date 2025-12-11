import { Response } from 'express';
import Order from '../models/Order';
import Cart from '../models/Cart';
import Course from '../models/Course';
import User from '../models/User';
import Notification from '../models/Notification';
import { AuthRequest } from '../middleware/auth';

// @desc    Create an order
// @route   POST /api/orders
// @access  Private
export const createOrder = async (req: AuthRequest, res: Response) => {
    try {
        const { paymentMethod } = req.body;

        // Get user's cart
        const cart = await Cart.findOne({ userId: req.user._id });

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Cart is empty'
            });
        }

        // Get course details and calculate total
        const courseIds = cart.items.map(item => item.courseId);
        const courses = await Course.find({ id: { $in: courseIds }, isActive: true });

        const orderItems = courses.map(course => ({
            courseId: course.id,
            price: course.price
        }));

        const total = orderItems.reduce((acc, item) => acc + item.price, 0);

        // Generate order ID
        const orderId = `ORD-${Date.now()}-${req.user._id.toString().slice(-6)}`;

        // Create order
        const order = await Order.create({
            orderId,
            userId: req.user._id,
            items: orderItems,
            total,
            status: 'pending',
            paymentMethod
        });

        // In a real app, you would integrate with a payment gateway here
        // For now, we'll just mark it as completed
        order.status = 'completed';
        order.paymentId = `PAY-${Date.now()}`;
        await order.save();

        // Update user's enrolled courses
        const user = await User.findById(req.user._id);
        if (user) {
            const newEnrolledCourses = [...new Set([...user.enrolledCourses, ...courseIds])];
            user.enrolledCourses = newEnrolledCourses;
            await user.save();
        }

        // Update course student count
        for (const courseId of courseIds) {
            await Course.findOneAndUpdate(
                { id: courseId },
                { $inc: { students: 1 } }
            );
        }

        // Clear cart
        cart.items = [];
        await cart.save();

        // Create notification
        await Notification.create({
            userId: req.user._id,
            type: 'success',
            title: 'Order Successful!',
            message: `Your order ${orderId} has been completed successfully. You can now access your courses.`,
            icon: '🎉'
        });

        res.status(201).json({
            success: true,
            data: order
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get user orders
// @route   GET /api/orders
// @access  Private
export const getMyOrders = async (req: AuthRequest, res: Response) => {
    try {
        const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });

        res.json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
export const getOrder = async (req: AuthRequest, res: Response) => {
    try {
        const order = await Order.findOne({
            orderId: req.params.id,
            userId: req.user._id
        });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        // Populate course details
        const courseIds = order.items.map(item => item.courseId);
        const courses = await Course.find({ id: { $in: courseIds } });

        const orderWithCourses = {
            ...order.toObject(),
            items: order.items.map(item => ({
                ...item,
                course: courses.find(c => c.id === item.courseId)
            }))
        };

        res.json({
            success: true,
            data: orderWithCourses
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders/admin/all
// @access  Private/Admin
export const getAllOrders = async (req: AuthRequest, res: Response) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 }).populate('userId', 'firstName lastName email');

        res.json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
