import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { UserModel } from '../models/userModel';

export const register = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
        if (await UserModel.findByEmail(email)) {
            return res.status(400).send("Email already in use.");
        }
        await UserModel.create(email, hashedPassword);
        res.status(201).send("User registered!");
    } catch (err) {
        res.status(500).send("Error saving user.");
    }
};

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const user = await UserModel.findByEmail(email);
    
    if (user && await bcrypt.compare(password, user.password)) {
        res.send("Login successful!");
    } else {
        res.status(401).send("Invalid credentials.");
    }
};