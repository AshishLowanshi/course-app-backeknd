import { Request, Response } from 'express';
import FAQ from '../models/FAQ';
import { AuthRequest } from '../middleware/auth';

// @desc    Get all FAQs
// @route   GET /api/faqs
// @access  Public
export const getFAQs = async (req: Request, res: Response) => {
    try {
        const { category } = req.query;

        // Build query
        const query: any = { isActive: true };

        if (category) {
            query.category = category;
        }

        const faqs = await FAQ.find(query).sort({ category: 1, order: 1 });

        res.json({
            success: true,
            count: faqs.length,
            data: faqs
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get FAQs by category
// @route   GET /api/faqs/category/:category
// @access  Public
export const getFAQsByCategory = async (req: Request, res: Response) => {
    try {
        const { category } = req.params;

        const faqs = await FAQ.find({
            category,
            isActive: true
        }).sort({ order: 1 });

        res.json({
            success: true,
            count: faqs.length,
            data: faqs
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all FAQ categories
// @route   GET /api/faqs/categories
// @access  Public
export const getFAQCategories = async (req: Request, res: Response) => {
    try {
        const categories = await FAQ.distinct('category', { isActive: true });

        res.json({
            success: true,
            count: categories.length,
            data: categories
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Create new FAQ
// @route   POST /api/faqs
// @access  Private/Admin
export const createFAQ = async (req: AuthRequest, res: Response) => {
    try {
        const { question, answer, category, order } = req.body;

        // Validate input
        if (!question || !answer) {
            return res.status(400).json({
                success: false,
                message: 'Please provide question and answer'
            });
        }

        const faq = await FAQ.create({
            question,
            answer,
            category: category || 'General',
            order: order || 0
        });

        res.status(201).json({
            success: true,
            data: faq
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update FAQ
// @route   PUT /api/faqs/:id
// @access  Private/Admin
export const updateFAQ = async (req: AuthRequest, res: Response) => {
    try {
        const faq = await FAQ.findById(req.params.id);

        if (!faq) {
            return res.status(404).json({
                success: false,
                message: 'FAQ not found'
            });
        }

        const updatedFAQ = await FAQ.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            data: updatedFAQ
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete FAQ
// @route   DELETE /api/faqs/:id
// @access  Private/Admin
export const deleteFAQ = async (req: AuthRequest, res: Response) => {
    try {
        const faq = await FAQ.findById(req.params.id);

        if (!faq) {
            return res.status(404).json({
                success: false,
                message: 'FAQ not found'
            });
        }

        // Soft delete - mark as inactive
        faq.isActive = false;
        await faq.save();

        res.json({
            success: true,
            message: 'FAQ deleted successfully'
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
