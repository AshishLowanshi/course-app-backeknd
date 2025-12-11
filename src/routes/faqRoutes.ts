import express from 'express';
import {
    getFAQs,
    getFAQsByCategory,
    getFAQCategories,
    createFAQ,
    updateFAQ,
    deleteFAQ
} from '../controllers/faqController';
import { protect, admin } from '../middleware/auth';

const router = express.Router();

// Public routes
router.get('/', getFAQs);
router.get('/categories', getFAQCategories);
router.get('/category/:category', getFAQsByCategory);

// Admin routes
router.post('/', protect, admin, createFAQ);
router.put('/:id', protect, admin, updateFAQ);
router.delete('/:id', protect, admin, deleteFAQ);

export default router;
