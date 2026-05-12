import { Request, Response } from 'express';
import { MemberModel } from '../models/memberModel';

export const getMembers = async (req: Request, res: Response) => {
    try {
        const members = await MemberModel.getAll();
        res.json(members);
    } catch (error) {
        res.status(500).json({ message: "Error fetching members" });
    }
};

export const addMember = async (req: Request, res: Response) => {
    // 1. name and skill still come from req.body
    const { name, skill } = req.body;

    // 2. The image path comes from req.file (added by Multer)
    // We store the path so we can access it later via http://localhost:3000/uploads/...
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    if (!name || !skill || !image_url) {
        return res.status(400).send("Name, skill, and image are all required.");
    }

    try {
        await MemberModel.create(name, skill, image_url);
        res.status(201).send("Member added successfully with image!");
    } catch (error) {
        res.status(500).send("Error saving member to database.");
    }
};

export const removeMember = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        await MemberModel.delete(Number(id));
        res.send("Member deleted.");
    } catch (error) {
        res.status(500).send("Error deleting member.");
    }
};