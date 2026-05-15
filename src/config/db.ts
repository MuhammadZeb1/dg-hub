import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '1234', 
    database: 'my_store'
});

// Directly create the table from code
export const setupDatabase = async () => {
    const createMembersTable = `
        CREATE TABLE IF NOT EXISTS members (
            id INT PRIMARY KEY AUTO_INCREMENT,
            name VARCHAR(255) NOT NULL,
            skill VARCHAR(255) NOT NULL,
            image_url VARCHAR(255)
        );
    `;
    const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
    );
`;

    const createPartnersTable = `
        CREATE TABLE IF NOT EXISTS partners (
            id INT PRIMARY KEY AUTO_INCREMENT,
            name VARCHAR(255) NOT NULL,
            logo_url VARCHAR(255) NOT NULL
        );
    `;

    const createJobsTable = `
    CREATE TABLE IF NOT EXISTS jobs (
        id INT PRIMARY KEY AUTO_INCREMENT,
        title VARCHAR(255) NOT NULL,
        location VARCHAR(255) NOT NULL,
        experience VARCHAR(255) NOT NULL,
        description TEXT,
        requirements TEXT
    );
`;
const createApplicationsTable = `
    CREATE TABLE IF NOT EXISTS applications (
        id INT PRIMARY KEY AUTO_INCREMENT,
        job_id INT NOT NULL,
        first_name VARCHAR(255) NOT NULL,
        last_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        relocate VARCHAR(10) NOT NULL,
        cv_url VARCHAR(255) NOT NULL,
        applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
    );
`;

// Inside your try block:
await pool.query(createApplicationsTable);

    try {
        await pool.query(createUsersTable);
        await pool.query(createMembersTable);
        await pool.query(createPartnersTable);
        await pool.query(createJobsTable);
        console.log("✅ All tables are ready!");
    } catch (err) {
        console.error("❌ Error creating tables:", err);
    }
};

export default pool;