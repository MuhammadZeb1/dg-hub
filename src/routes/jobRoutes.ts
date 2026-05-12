import { Router } from 'express';
import { getJobs, addJob, removeJob } from '../controllers/jobController';

const router = Router();

// GET all open positions for the table in image_1d44e7.png
router.get('/', getJobs);

// POST a new position with description and requirements
router.post('/', addJob);

// DELETE a position by ID
router.delete('/:id', removeJob);

export default router;