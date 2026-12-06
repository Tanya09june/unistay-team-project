import { Router } from 'express';
import {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile
} from '../controllers/userController.js';

const router = Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

router.route('/:id')
    .get(getUserProfile)
    .put(updateUserProfile);

export default router;
