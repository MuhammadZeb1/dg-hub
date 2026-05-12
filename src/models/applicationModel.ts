import pool from '../config/db';

export const ApplicationModel = {
    // CREATE: Save a new application
    create: async (jobId: number, firstName: string, lastName: string, email: string, relocate: string, cvUrl: string) => {
        const query = `
            INSERT INTO applications (job_id, first_name, last_name, email, relocate, cv_url) 
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const [result] = await pool.query(query, [jobId, firstName, lastName, email, relocate, cvUrl]);
        return result;
    },

    // READ: Get all applications (Joining with Jobs to see the Title)
    getAll: async () => {
        const query = `
            SELECT a.*, j.title as job_title 
            FROM applications a 
            JOIN jobs j ON a.job_id = j.id 
            ORDER BY a.applied_at DESC
        `;
        const [rows] = await pool.query(query);
        return rows;
    },

    // READ: Get one specific application
    getById: async (id: number) => {
        const [rows] = await pool.query('SELECT * FROM applications WHERE id = ?', [id]);
        return (rows as any)[0];
    },

    // DELETE: Remove an application
    delete: async (id: number) => {
        await pool.query('DELETE FROM applications WHERE id = ?', [id]);
    }
};