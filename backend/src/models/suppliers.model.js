// models/proveedores.model.js
import pool from "../db/connection.js";

export const crearProveedor = async (proveedor) => {
  const { nombre, nit, telefono, email, direccion } = proveedor;

  const query = `
    INSERT INTO proveedores (nombre, nit, telefono, email, direccion)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
  `;

  const values = [nombre, nit, telefono, email, direccion];

  const result = await pool.query(query, values);

  return result.rows[0];
};

export const obtenerProveedores = async () => {
  const result = await pool.query("SELECT * FROM proveedores ORDER BY id ASC");
  return result.rows;
};
