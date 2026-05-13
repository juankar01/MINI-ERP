import {
  crearProveedor,
  obtenerProveedores,
} from "../models/suppliers.model.js";

export const createProveedores = async (req, res) => {
  try {
    const { nombre, nit, telefono, email, direccion } = req.body;

    if (!nombre || !nit || !telefono || !email) {
      return res.status(400).json({
        message:
          "El nombre, nit, telefono y email del proovedor son obligatorios",
      });
    }

    const nuevoProveedor = await nuevoProveedor ({
        nombre,
        nit,
        telefono,
        email,
        direccion,
    });

    res.status(201).json({
        message: "Proveedor creado correctamente",
        proveedor: nuevoProveedor,
    });
  } catch (error) {
    res.status(500).json({
        message: "Error al crear proovedor",
        error: error.message,
    })
  }
};
