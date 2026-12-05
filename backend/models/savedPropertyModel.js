import mongoose from 'mongoose';

/**
 * Saved Property Schema for Student Bookmarks
 */
const savedPropertySchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required']
        },
        property_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Property',
            required: [true, 'Property ID is required']
        }
    },
    {
        timestamps: true,
        collection: 'savedproperties'
    }
);

// Prevent duplicate bookmarks for same user and property
savedPropertySchema.index({ user_id: 1, property_id: 1 }, { unique: true });

const SavedProperty = mongoose.model('SavedProperty', savedPropertySchema, 'savedproperties');

export default SavedProperty;
