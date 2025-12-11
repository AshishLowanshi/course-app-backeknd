import mongoose, { Schema, Document } from 'mongoose';

export interface IWishlist extends Document {
    userId: mongoose.Types.ObjectId;
    items: {
        courseId: number;
        addedAt: Date;
    }[];
    createdAt: Date;
    updatedAt: Date;
}

const WishlistSchema: Schema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    items: [{
        courseId: {
            type: Number,
            required: true
        },
        addedAt: {
            type: Date,
            default: Date.now
        }
    }]
}, {
    timestamps: true
});

export default mongoose.model<IWishlist>('Wishlist', WishlistSchema);
