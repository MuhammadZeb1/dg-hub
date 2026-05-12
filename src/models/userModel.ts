import pool from '../config/db';

export const UserModel = {
    async findByEmail(email: string) {
        const [rows]: any = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    },
    async create(email: string, passwordHash: string) {
        return await pool.execute('INSERT INTO users (email, password) VALUES (?, ?)', [email, passwordHash]);
    }
};