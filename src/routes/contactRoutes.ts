import { Router } from 'express';
import { sendContactEmail } from '../controllers/contactController';

const router = Router();

/**
 * POST /contact/send
 * This route triggers the Nodemailer controller to send the form data
 * to zebafridiuu@gmail.com
 */
router.post('/send', sendContactEmail);

export default router;