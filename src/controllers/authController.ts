import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { UserModel } from '../models/userModel';

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        console.log(email, password);

        const user = await UserModel.findByEmail(email);

        console.log(user);

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        console.log(isMatch);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        return res.status(200).json({
            message: "Admin login successful!"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};