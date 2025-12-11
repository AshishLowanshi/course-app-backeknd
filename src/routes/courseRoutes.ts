import express from 'express';
import {
    getCourses,
    getCourse,
    createCourse,
    updateCourse,
    deleteCourse,
    getCategories
} from '../controllers/courseController';
import { protect, admin } from '../middleware/auth';

const router = express.Router();

router.get('/', getCourses);
router.get('/categories', getCategories);
router.get('/:id', getCourse);
router.post('/', protect, admin, createCourse);
router.put('/:id', protect, admin, updateCourse);
router.delete('/:id', protect, admin, deleteCourse);

export default router;
