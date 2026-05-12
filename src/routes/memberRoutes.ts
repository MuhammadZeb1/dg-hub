import { Router } from 'express';
import { getMembers, addMember, removeMember } from '../controllers/memberController';
import { upload } from '../middleware/uploadMiddleware';

const router = Router();

router.get('/', getMembers);
router.post('/', upload.single('image'), addMember);
router.delete('/:id', removeMember);

export default router;