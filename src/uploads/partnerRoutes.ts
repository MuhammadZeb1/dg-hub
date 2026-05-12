import { Router } from 'express';
import { 
    getPartners, 
    addPartner, 
    updatePartner, 
    removePartner 
} from '../controllers/partnerController';
import { upload } from '../middleware/uploadMiddleware';

const router = Router();

// GET all partners (e.g., to display the grid in image_0cc07d.png)
router.get('/', getPartners);

// POST a new partner logo
router.post('/', upload.single('image'), addPartner);

// PUT (Update) an existing partner
router.put('/:id', upload.single('image'), updatePartner);

// DELETE a partner
router.delete('/:id', removePartner);

export default router;