import { Router } from 'express';
import {
  getMyProfile,
  updateMyProfile,
  deleteMyAccount,
} from '../controllers/profile-controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

router.get('/me', protect, getMyProfile);
router.put('/me', protect, updateMyProfile);
router.delete('/me', protect, deleteMyAccount);

export default router;
