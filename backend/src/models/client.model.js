import pool from "../config/dbConnect.js";

export const crearCliente = async (cliente) => {
  const { nombre, documento, telefono, email, direccion } = cliente;

  const query = `
    INSERT INTO clientes (nombre, documento, telefono, email, direccion)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
  `;

  const values = [nombre, documento, telefono, email, direccion];

  const result = await pool.query(query, values);

  return result.rows[0];
};

export const obtenerClientes = async () => {
  const result = await pool.query("SELECT * FROM clientes ORDER BY id ASC");

  return result.rows;
};

export const obtenerClientePorId = async (id) => {
  const result = await pool.query("SELECT * FROM clientes WHERE id = $1", [id]);

  return result.rows[0];
};

export const actualizarCliente = async (id, cliente) => {
  const { nombre, documento, telefono, email, direccion } = cliente;

  const query = `
    UPDATE clientes
    SET nombre = $1,
        documento = $2,
        telefono = $3,
        email = $4,
        direccion = $5
    WHERE id = $6
    RETURNING *;
  `;

  const values = [nombre, documento, telefono, email, direccion, id];

  const result = await pool.query(query, values);

  return result.rows[0];
};

export const eliminarCliente = async (id) => {
  const result = await pool.query(
    "DELETE FROM clientes WHERE id = $1 RETURNING *",
    [id],
  );

  return result.rows[0];
};
