import pool from "../config/dbConnect.js";

// Función para crear un nuevo cliente
export const crearCliente = async (cliente) => {
  // Sacamos los datos que vienen del objeto cliente
  const { nombre, documento, telefono, email, direccion } = cliente;

  // Consulta SQL para insertar un cliente en la tabla
  const query = `
    INSERT INTO clientes (nombre, documento, telefono, email, direccion)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
  `;

  // Valores que se van a enviar a la consulta
  const values = [nombre, documento, telefono, email, direccion];

  // Ejecuta la consulta en PostgreSQL
  const result = await pool.query(query, values);

  // Devuelve el cliente creado
  return result.rows[0];
};

// Función para obtener todos los clientes
export const obtenerClientes = async () => {
  // Consulta todos los clientes y los ordena por id
  const result = await pool.query("SELECT * FROM clientes ORDER BY id ASC");

  // Devuelve la lista de clientes
  return result.rows;
};

// Función para obtener un cliente por su id
export const obtenerClientePorId = async (id) => {
  // Busca un cliente específico usando el id
  const result = await pool.query("SELECT * FROM clientes WHERE id = $1", [id]);

  // Devuelve el cliente encontrado
  return result.rows[0];
};

// Función para actualizar un cliente
export const actualizarCliente = async (id, cliente) => {
  // Sacamos los nuevos datos del cliente
  const { nombre, documento, telefono, email, direccion } = cliente;

  // Consulta SQL para actualizar los datos del cliente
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

  // Valores que se van a actualizar
  const values = [nombre, documento, telefono, email, direccion, id];

  // Ejecuta la actualización en PostgreSQL
  const result = await pool.query(query, values);

  // Devuelve el cliente actualizado
  return result.rows[0];
};

// Función para eliminar un cliente
export const eliminarCliente = async (id) => {
  // Elimina el cliente según su id
  const result = await pool.query(
    "DELETE FROM clientes WHERE id = $1 RETURNING *",
    [id],
  );

  // Devuelve el cliente eliminado
  return result.rows[0];
};
