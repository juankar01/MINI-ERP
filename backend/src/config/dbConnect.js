// Importamos postgress y leemos el .env
import pkg from "pg";
import "dotenv/config";

// Creamos una funcion llamada pool (pool maneja conexiones automaticamente)
const { Pool } = pkg;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

export default pool;
