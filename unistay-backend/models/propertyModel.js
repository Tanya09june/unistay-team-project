import mongoose from 'mongoose';

/**
 * Property Schema aligned with UniStay React Frontend
 */
const propertySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Property title is required'],
            trim: true
        },
        city: {
            type: String,
            required: [true, 'City is required'],
            enum: {
                values: ['Helsinki', 'Espoo', 'Vantaa'],
                message: '{VALUE} is not a supported city in the Helsinki Metropolitan Region'
            }
        },
        zone: {
            type: String,
            required: [true, 'HSL transit zone is required'],
            trim: true
        },
        price: {
            type: Number,
            required: [true, 'Monthly rent price is required'],
            min: [0, 'Price must be greater than or equal to 0']
        },
        currency: {
            type: String,
            default: '€'
        },
        period: {
            type: String,
            default: '/ month'
        },
        type: {
            type: String,
            required: [true, 'Accommodation type is required'],
            trim: true
        },
        size: {
            type: String,
            trim: true
        },
        coordinates: {
            lat: {
                type: Number,
                required: [true, 'Latitude coordinate is required']
            },
            lng: {
                type: Number,
                required: [true, 'Longitude coordinate is required']
            }
        },
        transit: {
            line: {
                type: String,
                trim: true
            },
            time: {
                type: String,
                trim: true
            }
        },
        image_url: {
            type: String,
            trim: true
        },
        available: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        collection: 'properties'
    }
);

const Property = mongoose.model('Property', propertySchema, 'properties');

export default Property;
