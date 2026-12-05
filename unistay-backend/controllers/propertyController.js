import Property from '../models/propertyModel.js';

/**
 * @desc    Create a new property listing
 * @route   POST /api/properties
 * @access  Public
 */
export const createProperty = async (req, res, next) => {
    try {
        const property = new Property(req.body);
        const savedProperty = await property.save();
        res.status(201).json(savedProperty);
    } catch (error) {
        next(error);
    }
};