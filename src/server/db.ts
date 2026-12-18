import mysql from "mysql2/promise";

/**
 * Shared MySQL/MariaDB pool. Credentials can be overridden with environment
 * variables; the defaults match the local demo database used by the sibling
 * ASP.NET projects.
 */
export const pool = mysql.createPool({
	host: process.env.DB_HOST ?? "127.0.0.1",
	port: Number(process.env.DB_PORT ?? 3306),
	user: process.env.DB_USER ?? "youtuber",
	password: process.env.DB_PASSWORD ?? "123456",
	database: process.env.DB_NAME ?? "youtuber",
	waitForConnections: true,
	connectionLimit: 10,
	queueLimit: 0,
});
