import express from 'express';
import {
    getCourseReviews,
    createReview,
    updateReview,
    deleteReview,
    markHelpful
} from '../controllers/reviewController';
import { protect } from '../middleware/auth';

const router = express.Router();

router.get('/:courseId', getCourseReviews);
router.post('/', protect, createReview);
router.put('/:id', protect, updateReview);
router.delete('/:id', protect, deleteReview);
router.put('/:id/helpful', protect, markHelpful);

export default router;
