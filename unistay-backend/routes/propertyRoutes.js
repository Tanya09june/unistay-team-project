import { Router } from 'express';
import {
    createProperty,
    getAllProperties,
    getPropertyById,
    updateProperty,
    deleteProperty
} from '../controllers/propertyController.js';

const router = Router();

router.route('/')
    .get(getAllProperties)
    .post(createProperty);

router.route('/:id')
    .get(getPropertyById)
    .put(updateProperty)
    .delete(deleteProperty);

export default router;
