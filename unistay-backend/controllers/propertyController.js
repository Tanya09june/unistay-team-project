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

/**
 * @desc    Get all properties with optional city and search filtering
 * @route   GET /api/properties
 * @access  Public
 */
export const getAllProperties = async (req, res, next) => {
    try {
        const { city, search } = req.query;
        const filter = {};

        // City filter (case-insensitive)
        if (city && city.toLowerCase() !== 'all' && city.toLowerCase() !== 'all cities') {
            filter.city = new RegExp(`^${city.trim()}$`, 'i');
        }

        // Keyword search across title, city, zone, and type
        if (search && search.trim() !== '') {
            const queryRegex = new RegExp(search.trim(), 'i');
            filter.$or = [
                { title: queryRegex },
                { city: queryRegex },
                { zone: queryRegex },
                { type: queryRegex }
            ];
        }

        const properties = await Property.find(filter).sort({ createdAt: -1 });
        res.status(200).json(properties);
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get single property by ID
 * @route   GET /api/properties/:id
 * @access  Public
 */
export const getPropertyById = async (req, res, next) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) {
            res.status(404);
            throw new Error(`Property with ID ${req.params.id} not found`);
        }
        res.status(200).json(property);
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Update property listing by ID
 * @route   PUT /api/properties/:id
 * @access  Public
 */
export const updateProperty = async (req, res, next) => {
    try {
        const updatedProperty = await Property.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedProperty) {
            res.status(404);
            throw new Error(`Property with ID ${req.params.id} not found`);
        }

        res.status(200).json(updatedProperty);
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Delete property listing by ID
 * @route   DELETE /api/properties/:id
 * @access  Public
 */
export const deleteProperty = async (req, res, next) => {
    try {
        const deletedProperty = await Property.findByIdAndDelete(req.params.id);

        if (!deletedProperty) {
            res.status(404);
            throw new Error(`Property with ID ${req.params.id} not found`);
        }

        res.status(200).json({
            message: 'Property deleted successfully',
            id: req.params.id
        });
    } catch (error) {
        next(error);
    }
};
