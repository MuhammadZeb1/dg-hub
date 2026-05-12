import { Request, Response } from 'express';
import { JobModel } from '../models/jobModel';

// GET all jobs
export const getJobs = async (req: Request, res: Response) => {
    try {
        const jobs = await JobModel.getAll();
        res.json(jobs);
    } catch (err) {
        console.error("Error fetching jobs:", err);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

// POST a new job (including description and requirements)
export const addJob = async (req: Request, res: Response) => {
    const { title, location, experience, description, requirements } = req.body;

    // Simple validation to ensure required fields aren't empty
    if (!title || !location || !experience) {
        return res.status(400).json({ error: "Title, location, and experience are required." });
    }

    try {
        await JobModel.create(title, location, experience, description, requirements);
        res.status(201).json({ 
            success: true, 
            message: "Job position added successfully!" 
        });
    } catch (err) {
        console.error("Error adding job:", err);
        res.status(500).json({ error: "Failed to add job" });
    }
};

// DELETE a job by ID
export const removeJob = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        await JobModel.delete(Number(id));
        res.json({ success: true, message: "Job deleted successfully." });
    } catch (err) {
        console.error("Error deleting job:", err);
        res.status(500).json({ error: "Failed to delete job" });
    }
};