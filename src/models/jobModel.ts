import pool from '../config/db';

export const JobModel = {

    getById: async (id: number) => {
        const [rows]: any = await pool.query(
            'SELECT * FROM jobs WHERE id = ?',
            [id]
        );

        return rows;
    },
    getAll: async () => {
        const [rows] = await pool.query('SELECT * FROM jobs');
        return rows;
    },
    // Updated to include description and requirements
    create: async (title: string, location: string, experience: string, description: string, requirements: string) => {
        const query = 'INSERT INTO jobs (title, location, experience, description, requirements) VALUES (?, ?, ?, ?, ?)';
        await pool.query(query, [title, location, experience, description, requirements]);
    },
    delete: async (id: number) => {
        await pool.query('DELETE FROM jobs WHERE id = ?', [id]);
    },
    update: async (id: number, title: string, location: string, experience: string, description: string, requirements: string) => {
        const query = 'UPDATE jobs SET title = ?, location = ?, experience = ?, description = ?, requirements = ? WHERE id = ?';
        await pool.query(query, [title, location, experience, description, requirements, id]);
    }
};