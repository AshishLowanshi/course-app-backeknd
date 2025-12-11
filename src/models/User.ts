import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    avatar?: string;
    enrolledCourses: number[];
    completedCourses: number[];
    role: 'user' | 'admin' | 'instructor';
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema: Schema = new Schema({
    firstName: {
        type: String,
        required: [true, 'First name is required'],
        trim: true
    },
    lastName: {
        type: String,
        required: [true, 'Last name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters'],
        select: false
    },
    avatar: {
        type: String,
        default: null
    },
    enrolledCourses: [{
        type: Number,
        default: []
    }],
    completedCourses: [{
        type: Number,
        default: []
    }],
    role: {
        type: String,
        enum: ['user', 'admin', 'instructor'],
        default: 'user'
    }
}, {
    timestamps: true
});

export default mongoose.model<IUser>('User', UserSchema);
