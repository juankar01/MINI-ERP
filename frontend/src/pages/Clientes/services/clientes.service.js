const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3200/api";

export const obtenerClientes = async () => {
  const response = await fetch(`${API_URL}/clientes`);

  if (!response.ok) {
    throw new Error("Error al obtener los clientes");
  }

  const data = await response.json();

  return data.clientes;
};

export const crearCliente = async (cliente) => {
  const response = await fetch(`${API_URL}/clientes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cliente),
  });

  if (!response.ok) {
    throw new Error("Error al crear el cliente");
  }

  const data = await response.json();

  return data.cliente;
};

export const actualizarCliente = async (id, cliente) => {
  const response = await fetch(`${API_URL}/clientes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cliente),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al actualizar el cliente");
  }

  return data.cliente;
};

export const eliminarCliente = async (id) => {
  const response = await fetch(`${API_URL}/clientes/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al eliminar el cliente");
  }

  return data.cliente;
};
