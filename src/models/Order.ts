import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
    orderId: string;
    userId: mongoose.Types.ObjectId;
    items: {
        courseId: number;
        price: number;
    }[];
    total: number;
    status: 'pending' | 'completed' | 'failed' | 'refunded';
    paymentMethod?: string;
    paymentId?: string;
    createdAt: Date;
    updatedAt: Date;
}

const OrderSchema: Schema = new Schema({
    orderId: {
        type: String,
        required: true,
        unique: true
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    items: [{
        courseId: {
            type: Number,
            required: true
        },
        price: {
            type: Number,
            required: true
        }
    }],
    total: {
        type: Number,
        required: true,
        min: 0
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed', 'refunded'],
        default: 'pending'
    },
    paymentMethod: String,
    paymentId: String
}, {
    timestamps: true
});

export default mongoose.model<IOrder>('Order', OrderSchema);
