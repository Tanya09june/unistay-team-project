import mongoose from 'mongoose';

/**
 * User Schema for UniStay Student Accounts
 */
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'User name is required'],
            trim: true
        },
        email: {
            type: String,
            required: [true, 'Email address is required'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [
                /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                'Please provide a valid email address'
            ]
        },
        university: {
            type: String,
            default: 'Metropolia UAS',
            trim: true
        },
        haka_verified: {
            type: Boolean,
            default: false
        },
        password_hash: {
            type: String,
            required: [true, 'Password hash is required']
        }
    },
    {
        timestamps: true,
        collection: 'users'
    }
);

const User = mongoose.model('User', userSchema, 'users');

export default User;
