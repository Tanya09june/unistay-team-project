import SavedProperty from '../models/savedPropertyModel.js';

/**
 * @desc    Get all saved accommodations for a user
 * @route   GET /api/saved/:userId
 * @access  Public
 */
export const getSavedPropertiesByUser = async (req, res, next) => {
    try {
        const { userId } = req.params;

        const savedList = await SavedProperty.find({ user_id: userId })
            .populate('property_id')
            .sort({ createdAt: -1 });

        res.status(200).json(savedList);
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Toggle save/bookmark a property for a user
 * @route   POST /api/saved/toggle
 * @access  Public
 */
export const toggleSaveProperty = async (req, res, next) => {
    try {
        const { user_id, property_id } = req.body;

        if (!user_id || !property_id) {
            res.status(400);
            throw new Error('user_id and property_id are required');
        }

        const existingBookmark = await SavedProperty.findOne({ user_id, property_id });

        if (existingBookmark) {
            await SavedProperty.findByIdAndDelete(existingBookmark._id);
            return res.status(200).json({
                message: 'Property removed from saved places',
                isSaved: false,
                property_id
            });
        }

        const newSaved = new SavedProperty({ user_id, property_id });
        const savedDoc = await newSaved.save();

        res.status(201).json({
            message: 'Property saved successfully',
            isSaved: true,
            savedProperty: savedDoc
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Remove a saved property bookmark by bookmark ID
 * @route   DELETE /api/saved/:id
 * @access  Public
 */
export const removeSavedProperty = async (req, res, next) => {
    try {
        const removed = await SavedProperty.findByIdAndDelete(req.params.id);

        if (!removed) {
            res.status(404);
            throw new Error(`Saved property bookmark with ID ${req.params.id} not found`);
        }

        res.status(200).json({
            message: 'Saved property removed successfully',
            id: req.params.id
        });
    } catch (error) {
        next(error);
    }
};
