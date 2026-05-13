import pool from "../config/dbConnect.js";

export const testDbConnection = async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      message: "Base de datos conectada correctamente",
      time: result.rows[0].now,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error conectando a la base de datos",
      error: error.message,
    });
  }
};
