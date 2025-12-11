import { Response } from 'express';
import Review from '../models/Review';
import Course from '../models/Course';
import { AuthRequest } from '../middleware/auth';

// @desc    Get reviews for a course
// @route   GET /api/reviews/:courseId
// @access  Public
export const getCourseReviews = async (req: AuthRequest, res: Response) => {
    try {
        const courseId = Number(req.params.courseId);

        const reviews = await Review.find({ courseId }).sort({ createdAt: -1 });

        res.json({
            success: true,
            count: reviews.length,
            data: reviews
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private
export const createReview = async (req: AuthRequest, res: Response) => {
    try {
        const { courseId, rating, comment } = req.body;

        if (!courseId || !rating || !comment) {
            return res.status(400).json({
                success: false,
                message: 'Please provide courseId, rating, and comment'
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

        // Check if user already reviewed this course
        const existingReview = await Review.findOne({
            courseId,
            userId: req.user._id
        });

        if (existingReview) {
            return res.status(400).json({
                success: false,
                message: 'You have already reviewed this course'
            });
        }

        // Create review
        const review = await Review.create({
            courseId,
            userId: req.user._id,
            userName: `${req.user.firstName} ${req.user.lastName}`,
            userAvatar: req.user.avatar,
            rating,
            comment,
            verified: req.user.enrolledCourses.includes(courseId)
        });

        // Update course rating
        await updateCourseRating(courseId);

        res.status(201).json({
            success: true,
            data: review
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Private
export const updateReview = async (req: AuthRequest, res: Response) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: 'Review not found'
            });
        }

        // Check if user owns this review
        if (review.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this review'
            });
        }

        review.rating = req.body.rating || review.rating;
        review.comment = req.body.comment || review.comment;

        await review.save();

        // Update course rating
        await updateCourseRating(review.courseId);

        res.json({
            success: true,
            data: review
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private
export const deleteReview = async (req: AuthRequest, res: Response) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: 'Review not found'
            });
        }

        // Check if user owns this review or is admin
        if (review.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this review'
            });
        }

        const courseId = review.courseId;
        await review.deleteOne();

        // Update course rating
        await updateCourseRating(courseId);

        res.json({
            success: true,
            message: 'Review deleted successfully'
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Mark review as helpful
// @route   PUT /api/reviews/:id/helpful
// @access  Private
export const markHelpful = async (req: AuthRequest, res: Response) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: 'Review not found'
            });
        }

        review.helpful += 1;
        await review.save();

        res.json({
            success: true,
            data: review
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Helper function to update course rating
async function updateCourseRating(courseId: number) {
    const reviews = await Review.find({ courseId });

    if (reviews.length > 0) {
        const avgRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;

        await Course.findOneAndUpdate(
            { id: courseId },
            {
                rating: Math.round(avgRating * 10) / 10,
                reviewCount: reviews.length
            }
        );
    } else {
        await Course.findOneAndUpdate(
            { id: courseId },
            {
                rating: 0,
                reviewCount: 0
            }
        );
    }
}
