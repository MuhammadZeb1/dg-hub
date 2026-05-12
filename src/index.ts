import express from 'express';
import path from 'path';
import { setupDatabase } from './config/db';

// Import Routes
import authRoutes from './routes/authRoutes';
import memberRoutes from './routes/memberRoutes';
import contactRoutes from './routes/contactRoutes';
import partnerRoutes from './routes/partnerRoutes';
import jobRoutes from './routes/jobRoutes';
import applicationRoutes from './routes/applicationRoutes';

const app = express();

// Middleware
app.use(express.json());
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Initialize Database
setupDatabase();

// --- MVC Route Mapping ---
app.use('/auth', authRoutes);       // Access via: /auth/register or /auth/login
app.use('/members', memberRoutes);   // Access via: /members
app.use('/partners', partnerRoutes); // Access via: /partners
app.use('/contact', contactRoutes);
app.use('/jobs', jobRoutes); // Access via: /jobs
app.use('/applications', applicationRoutes); // Access via: /applications

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});