import { Request, Response } from 'express';
import Course from '../models/Course';
import { AuthRequest } from '../middleware/auth';

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
export const getCourses = async (req: Request, res: Response) => {
    try {
        const { category, level, search, minPrice, maxPrice, sort } = req.query;

        // Build query
        let query: any = { isActive: true };

        if (category) {
            query.category = category;
        }

        if (level) {
            query.level = level;
        }

        if (search) {
            query.$text = { $search: search as string };
        }

        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        // Execute query
        let coursesQuery = Course.find(query);

        // Sorting
        if (sort === 'price-asc') {
            coursesQuery = coursesQuery.sort({ price: 1 });
        } else if (sort === 'price-desc') {
            coursesQuery = coursesQuery.sort({ price: -1 });
        } else if (sort === 'rating') {
            coursesQuery = coursesQuery.sort({ rating: -1 });
        } else if (sort === 'popular') {
            coursesQuery = coursesQuery.sort({ students: -1 });
        } else {
            coursesQuery = coursesQuery.sort({ createdAt: -1 });
        }

        const courses = await coursesQuery;

        res.json({
            success: true,
            count: courses.length,
            data: courses
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get single course
// @route   GET /api/courses/:id
// @access  Public
export const getCourse = async (req: Request, res: Response) => {
    try {
        const course = await Course.findOne({ id: Number(req.params.id), isActive: true });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.json({
            success: true,
            data: course
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Create a course
// @route   POST /api/courses
// @access  Private/Admin
export const createCourse = async (req: AuthRequest, res: Response) => {
    try {
        // Get the highest course ID and increment
        const lastCourse = await Course.findOne().sort({ id: -1 });
        const newId = lastCourse ? lastCourse.id + 1 : 1;

        const course = await Course.create({
            ...req.body,
            id: newId
        });

        res.status(201).json({
            success: true,
            data: course
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update a course
// @route   PUT /api/courses/:id
// @access  Private/Admin
export const updateCourse = async (req: AuthRequest, res: Response) => {
    try {
        const course = await Course.findOneAndUpdate(
            { id: Number(req.params.id) },
            req.body,
            { new: true, runValidators: true }
        );

        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.json({
            success: true,
            data: course
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete a course
// @route   DELETE /api/courses/:id
// @access  Private/Admin
export const deleteCourse = async (req: AuthRequest, res: Response) => {
    try {
        // Soft delete - just set isActive to false
        const course = await Course.findOneAndUpdate(
            { id: Number(req.params.id) },
            { isActive: false },
            { new: true }
        );

        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.json({
            success: true,
            message: 'Course deleted successfully'
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get course categories
// @route   GET /api/courses/categories
// @access  Public
export const getCategories = async (req: Request, res: Response) => {
    try {
        const categories = await Course.distinct('category', { isActive: true });

        res.json({
            success: true,
            data: categories.filter(Boolean)
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
