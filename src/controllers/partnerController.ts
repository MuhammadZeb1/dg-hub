import { Request, Response } from 'express';
import { PartnerModel } from '../models/partnerModel';

export const getPartners = async (req: Request, res: Response) => {
    try {
        const partners = await PartnerModel.getAll();
        res.json(partners);
    } catch (error) {
        res.status(500).send("Error fetching partners");
    }
};

export const addPartner = async (req: Request, res: Response) => {
    const { name } = req.body;
    const logo_url = req.file ? `/uploads/${req.file.filename}` : null;

    if (!name || !logo_url) return res.status(400).send("Name and logo are required");

    try {
        await PartnerModel.create(name, logo_url);
        res.status(201).send("Partner logo added!");
    } catch (error) {
        res.status(500).send("Error adding partner");
    }
};

export const updatePartner = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name } = req.body;
    const logo_url = req.file ? `/uploads/${req.file.filename}` : undefined;

    try {
        await PartnerModel.update(Number(id), name, logo_url);
        res.send("Partner updated successfully");
    } catch (error) {
        res.status(500).send("Error updating partner");
    }
};

export const removePartner = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        await PartnerModel.delete(Number(id));
        res.send("Partner deleted");
    } catch (error) {
        res.status(500).send("Error deleting partner");
    }
};