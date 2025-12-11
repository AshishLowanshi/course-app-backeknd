import express from 'express';
import { getCart, addToCart, removeFromCart, clearCart } from '../controllers/cartController';
import { protect } from '../middleware/auth';

const router = express.Router();

router.get('/', protect, getCart);
router.post('/', protect, addToCart);
router.delete('/:courseId', protect, removeFromCart);
router.delete('/', protect, clearCart);

export default router;
