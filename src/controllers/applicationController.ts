import { Request, Response } from 'express';
import { ApplicationModel } from '../models/applicationModel';
import { JobModel } from '../models/jobModel';
import nodemailer from 'nodemailer';

// Handle New Application (POST)
export const submitApplication = async (req: Request, res: Response) => {
    const { firstName, lastName, email, relocate, jobId } = req.body;
    const file = req.file;

    if (!file || !firstName || !jobId) {
        return res.status(400).json({ message: "Please fill all fields and upload CV." });
    }

    try {
        // 1. Save to DB
        await ApplicationModel.create(Number(jobId), firstName, lastName, email, relocate, file.path);

        // 2. Fetch Job Title for Email
        const [job]: any = await JobModel.getById(Number(jobId)); // Make sure your JobModel has getById
        const jobTitle = job ? job.title : "Position";

        // 3. Send Email
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
        });

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.CONTACT_RECEIVER,
            subject: `New Applicant: ${firstName} for ${jobTitle}`,
            text: `Candidate ${firstName} ${lastName} has applied for ${jobTitle}.\nWilling to relocate: ${relocate}`,
            attachments: [{ filename: file.originalname, path: file.path }]
        });

        res.status(201).json({ success: true, message: "Application submitted successfully!" });
    } catch (error) {
        res.status(500).json({ error: "Failed to process application." });
    }
};

// List all Applications (GET)
export const listApplications = async (req: Request, res: Response) => {
    try {
        const apps = await ApplicationModel.getAll();
        res.json(apps);
    } catch (error) {
        res.status(500).json({ error: "Could not fetch applications." });
    }
};

// Delete Application (DELETE)
export const removeApplication = async (req: Request, res: Response) => {
    try {
        await ApplicationModel.delete(Number(req.params.id));
        res.json({ message: "Application deleted." });
    } catch (error) {
        res.status(500).json({ error: "Delete failed." });
    }
};