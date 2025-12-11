import mongoose, { Schema, Document } from 'mongoose';

export interface ICourse extends Document {
    id: number;
    title: string;
    subtitle?: string;
    description?: string;
    tags: string[];
    price: number;
    strikePrice?: number;
    discountLabel?: string;
    rating?: number;
    reviewCount?: number;
    students?: number;
    duration?: string;
    level?: 'Beginner' | 'Intermediate' | 'Advanced';
    category?: string;
    instructor?: {
        name: string;
        title: string;
        avatar?: string;
    };
    curriculum?: {
        title: string;
        lessons: string[];
    }[];
    whatYouLearn?: string[];
    requirements?: string[];
    thumbnail?: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const CourseSchema: Schema = new Schema({
    id: {
        type: Number,
        required: true,
        unique: true
    },
    title: {
        type: String,
        required: [true, 'Course title is required'],
        trim: true
    },
    subtitle: {
        type: String,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    tags: [{
        type: String,
        trim: true
    }],
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: 0
    },
    strikePrice: {
        type: Number,
        min: 0
    },
    discountLabel: String,
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
    },
    reviewCount: {
        type: Number,
        default: 0
    },
    students: {
        type: Number,
        default: 0
    },
    duration: String,
    level: {
        type: String,
        enum: ['Beginner', 'Intermediate', 'Advanced']
    },
    category: String,
    instructor: {
        name: String,
        title: String,
        avatar: String
    },
    curriculum: [{
        title: String,
        lessons: [String]
    }],
    whatYouLearn: [String],
    requirements: [String],
    thumbnail: String,
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Index for search functionality
CourseSchema.index({ title: 'text', description: 'text', subtitle: 'text' });

export default mongoose.model<ICourse>('Course', CourseSchema);
