import { Router } from 'express';
import { submitApplication, listApplications, removeApplication } from '../controllers/applicationController';
import { upload } from '../middleware/uploadMiddleware';

const router = Router();

// Endpoint: POST /applications/apply
router.post('/apply', upload.single('cv'), submitApplication);

// Endpoint: GET /applications (To see all candidates in your admin panel)
router.get('/', listApplications);

// Endpoint: DELETE /applications/:id
router.delete('/:id', removeApplication);

export default router;