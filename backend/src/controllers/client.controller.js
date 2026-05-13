import {
  crearCliente,
  obtenerClientes,
  obtenerClientePorId,
  actualizarCliente,
  eliminarCliente,
} from "../models/client.model.js";

export const createCliente = async (req, res) => {
  try {
    // Contiene los datos enviado por el body
    const { nombre, documento, telefono, email, direccion } = req.body;

    // Error 400: Faltan campos en el formulario
    if (!nombre || !documento || !telefono) {
      return res.status(400).json({
        message: "El nombre, documento y telefono del cliente son obligatorios",
      });
    }

    const nuevoCliente = await crearCliente({
      nombre,
      documento,
      telefono,
      email,
      direccion,
    });

    // Respuesta correcta de cliente creado
    res.status(201).json({
      message: "Cliente creado correctamente",
      cliente: nuevoCliente,
    });
    // Error al crear cliente desde el servidor
  } catch (error) {
    res.status(500).json({
      message: "Error al crear cliente",
      error: error.message,
    });
  }
};

export const getClientes = async (req, res) => {
  try {
    const clientes = await obtenerClientes();

    res.json({
      message: "Clientes obtenidos correctamente",
      clientes,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al obtener clientes",
      error: error.message,
    });
  }
};

export const getClienteById = async (req, res) => {
  try {
    const { id } = req.params;

    const cliente = await obtenerClientePorId(id);

    if (!cliente) {
      return res.status(404).json({
        message: "Cliente no encontrado",
      });
    }

    res.json({
      message: "Cliente obtenido correctamente",
      cliente,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al obtener cliente",
      error: error.message,
    });
  }
};

export const updateCliente = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, documento, telefono, email, direccion } = req.body;

    if (!nombre || !documento || !telefono) {
      return res.status(400).json({
        message: "El nombre, documento y telefono del cliente son obligatorios",
      });
    }

    const clienteActualizado = await actualizarCliente(id, {
      nombre,
      documento,
      telefono,
      email,
      direccion,
    });

    if (!clienteActualizado) {
      return res.status(404).json({
        message: "Cliente no encontrado",
      });
    }

    res.json({
      message: "Cliente actualizado correctamente",
      cliente: clienteActualizado,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al actualizar cliente",
      error: error.message,
    });
  }
};

export const deleteCliente = async (req, res) => {
  try {
    const { id } = req.params;

    const clienteEliminado = await eliminarCliente(id);

    if (!clienteEliminado) {
      return res.status(404).json({
        message: "Cliente no encontrado",
      });
    }

    res.json({
      message: "Cliente eliminado correctamente",
      cliente: clienteEliminado,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al eliminar cliente",
      error: error.message,
    });
  }
};
