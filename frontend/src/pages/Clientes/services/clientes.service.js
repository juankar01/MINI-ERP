const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3200/api";

// Obtiene todos los clientes desde el backend
export const obtenerClientes = async () => {
  // Hace una petición GET a /api/clientes
  const response = await fetch(`${API_URL}/clientes`);

  // Si la respuesta falla, muestra un error
  if (!response.ok) {
    throw new Error("Error al obtener los clientes");
  }

  // Convierte la respuesta a formato JSON
  const data = await response.json();

  // Devuelve solo la lista de clientes
  return data.clientes;
};

export const crearCliente = async (cliente) => {
  // Hace una petición POST enviando los datos del cliente
  const response = await fetch(`${API_URL}/clientes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cliente),
  });

  // Si no se pudo crear, muestra un error
  if (!response.ok) {
    throw new Error("Error al crear el cliente");
  }

  // Convierte la respuesta a JSON
  const data = await response.json();

  // Devuelve el cliente creado
  return data.cliente;
};

export const actualizarCliente = async (id, cliente) => {
  // Hace una petición PUT al cliente que se quiere actualizar
  const response = await fetch(`${API_URL}/clientes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cliente),
  });

  // Convierte la respuesta a JSON
  const data = await response.json();

  // Si hubo error, muestra el mensaje del backend
  if (!response.ok) {
    throw new Error(data.message || "Error al actualizar el cliente");
  }

  // Devuelve el cliente actualizado
  return data.cliente;
};

export const eliminarCliente = async (id) => {
  // Hace una petición DELETE al cliente seleccionado
  const response = await fetch(`${API_URL}/clientes/${id}`, {
    method: "DELETE",
  });

  // Convierte la respuesta a JSON
  const data = await response.json();

  // Si hubo error, muestra el mensaje del backend
  if (!response.ok) {
    throw new Error(data.message || "Error al eliminar el cliente");
  }

  // Devuelve el cliente eliminado
  return data.cliente;
};
