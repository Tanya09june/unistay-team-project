import crypto from 'crypto';
import User from '../models/userModel.js';

// Helper to hash password using standard SHA-256
const hashPassword = (password) => {
    return crypto.createHash('sha256').update(password).digest('hex');
};

/**
 * @desc    Register a new student user
 * @route   POST /api/users/register
 * @access  Public
 */
export const registerUser = async (req, res, next) => {
    try {
        const { name, email, password, university, haka_verified } = req.body;

        if (!name || !email || !password) {
            res.status(400);
            throw new Error('Please provide name, email, and password');
        }

        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            res.status(400);
            throw new Error('User already exists with this email');
        }

        const user = new User({
            name,
            email: email.toLowerCase(),
            university: university || 'Metropolia UAS',
            haka_verified: haka_verified || false,
            password_hash: hashPassword(password)
        });

        const savedUser = await user.save();

        res.status(201).json({
            _id: savedUser._id,
            name: savedUser.name,
            email: savedUser.email,
            university: savedUser.university,
            haka_verified: savedUser.haka_verified,
            createdAt: savedUser.createdAt
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Authenticate user & log in
 * @route   POST /api/users/login
 * @access  Public
 */
export const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400);
            throw new Error('Please provide email and password');
        }

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user || user.password_hash !== hashPassword(password)) {
            res.status(401);
            throw new Error('Invalid email or password');
        }

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            university: user.university,
            haka_verified: user.haka_verified,
            message: 'Login successful'
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get user profile by ID
 * @route   GET /api/users/:id
 * @access  Public
 */
export const getUserProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select('-password_hash');
        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }
        res.status(200).json(user);
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Update user profile by ID
 * @route   PUT /api/users/:id
 * @access  Public
 */
export const updateUserProfile = async (req, res, next) => {
    try {
        const updateData = { ...req.body };

        // If updating password, hash it
        if (updateData.password) {
            updateData.password_hash = hashPassword(updateData.password);
            delete updateData.password;
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        ).select('-password_hash');

        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }

        res.status(200).json(user);
    } catch (error) {
        next(error);
    }
};
