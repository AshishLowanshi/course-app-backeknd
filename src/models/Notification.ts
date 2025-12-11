import mongoose, { Schema, Document } from 'mongoose';

export interface INotification extends Document {
    userId: mongoose.Types.ObjectId;
    type: 'info' | 'success' | 'warning' | 'achievement';
    title: string;
    message: string;
    icon?: string;
    read: boolean;
    actionUrl?: string;
    createdAt: Date;
}

const NotificationSchema: Schema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    type: {
        type: String,
        enum: ['info', 'success', 'warning', 'achievement'],
        default: 'info'
    },
    title: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    icon: String,
    read: {
        type: Boolean,
        default: false
    },
    actionUrl: String
}, {
    timestamps: true
});

// Index for efficient querying
NotificationSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.model<INotification>('Notification', NotificationSchema);
