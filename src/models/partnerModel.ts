import pool from '../config/db';

export const PartnerModel = {
    getAll: async () => {
        const [rows] = await pool.query('SELECT * FROM partners');
        return rows;
    },

    create: async (name: string, logoUrl: string) => {
        await pool.query('INSERT INTO partners (name, logo_url) VALUES (?, ?)', [name, logoUrl]);
    },

    // Added Update Operation
    update: async (id: number, name: string, logoUrl?: string) => {
        if (logoUrl) {
            await pool.query('UPDATE partners SET name = ?, logo_url = ? WHERE id = ?', [name, logoUrl, id]);
        } else {
            await pool.query('UPDATE partners SET name = ? WHERE id = ?', [name, id]);
        }
    },

    delete: async (id: number) => {
        await pool.query('DELETE FROM partners WHERE id = ?', [id]);
    }
};