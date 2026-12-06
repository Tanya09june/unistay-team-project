import { Router } from 'express';
import {
    getSavedPropertiesByUser,
    toggleSaveProperty,
    removeSavedProperty
} from '../controllers/savedPropertyController.js';

const router = Router();

router.post('/toggle', toggleSaveProperty);
router.get('/:userId', getSavedPropertiesByUser);
router.delete('/:id', removeSavedProperty);

export default router;
