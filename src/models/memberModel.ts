import pool from '../config/db';

export const MemberModel = {
    // 1. Get everyone (Muhammad Adeel, Ali Khan, Sara Ahmed)
    getAll: async () => {
        const [rows] = await pool.query('SELECT * FROM members');
        return rows;
    },

    // 2. Create new member with the path provided by Multer
    create: async (name: string, skill: string, imageUrl: string) => {
        const query = 'INSERT INTO members (name, skill, image_url) VALUES (?, ?, ?)';
        await pool.query(query, [name, skill, imageUrl]);
    },

    // 3. Updated: Now supports updating the image_url too!
    update: async (id: number, name: string, skill: string, imageUrl?: string) => {
        if (imageUrl) {
            // Update everything including the new photo
            const query = 'UPDATE members SET name = ?, skill = ?, image_url = ? WHERE id = ?';
            await pool.query(query, [name, skill, imageUrl, id]);
        } else {
            // Update only name and skill if no new photo is uploaded
            const query = 'UPDATE members SET name = ?, skill = ? WHERE id = ?';
            await pool.query(query, [name, skill, id]);
        }
    },

    // 4. Delete member by ID
    delete: async (id: number) => {
        await pool.query('DELETE FROM members WHERE id = ?', [id]);
    }
};