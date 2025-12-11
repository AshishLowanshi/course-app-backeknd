import express from 'express';
import {
    createOrder,
    getMyOrders,
    getOrder,
    getAllOrders
} from '../controllers/orderController';
import { protect, admin } from '../middleware/auth';

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/', protect, getMyOrders);
router.get('/admin/all', protect, admin, getAllOrders);
router.get('/:id', protect, getOrder);

export default router;
