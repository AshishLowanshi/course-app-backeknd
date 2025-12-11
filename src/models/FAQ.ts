import mongoose, { Document, Schema } from 'mongoose';

export interface IFAQ extends Document {
    question: string;
    answer: string;
    category: string;
    order: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const FAQSchema: Schema = new Schema(
    {
        question: {
            type: String,
            required: [true, 'Please add a question'],
            trim: true
        },
        answer: {
            type: String,
            required: [true, 'Please add an answer'],
            trim: true
        },
        category: {
            type: String,
            required: [true, 'Please add a category'],
            enum: ['General', 'Courses', 'Payment', 'Account', 'Technical', 'Other'],
            default: 'General'
        },
        order: {
            type: Number,
            default: 0
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

// Index for faster queries
FAQSchema.index({ category: 1, order: 1 });
FAQSchema.index({ isActive: 1 });

export default mongoose.model<IFAQ>('FAQ', FAQSchema);
