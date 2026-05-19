import "dotenv/config";
import app from "./app.js";
import pool from "./src/config/dbConnect.js";

const PORT = process.env.PORT || 3200;

app.listen(PORT, async () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);

  try {
    const result = await pool.query("SELECT NOW()");
    console.log("Base de datos conectada correctamente:", result.rows[0].now);
  } catch (error) {
    console.log("Error conectando a la base de datos:", error.message);
  }
});