import { useEffect, useState } from "react";
import {
  obtenerClientes,
  crearCliente,
  actualizarCliente,
  eliminarCliente,
} from "./services/clientes.service";

// Estados
function Clientes() {
  // Guarda lista de clientes
  const [clientes, setClientes] = useState([]);
  // Controla el estado de carga
  const [cargando, setCargando] = useState(true);
  // Guarda errores si algo falla
  const [error, setError] = useState("");

  // Controla si se muestra o no el modal
  const [mostrarModal, setMostrarModal] = useState(false);
  const [guardando, setGuardando] = useState(false);

  // // Indica si el modal está en modo crear o editar
  const [modoEdicion, setModoEdicion] = useState(false);

  // Guarda el id del cliente que se está editando
  const [clienteEditandoId, setClienteEditandoId] = useState(null);

  // Guarda los datos del formulario
  const [form, setForm] = useState({
    nombre: "",
    documento: "",
    telefono: "",
    email: "",
    direccion: "",
  });

  // Carga los clientes cuando abre la página
  useEffect(() => {
    cargarClientes();
  }, []);

  // Consulta los clientes al backend
  const cargarClientes = async () => {
    try {
      const data = await obtenerClientes();
      setClientes(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  };

  // Abre el modal para crear un cliente
  const abrirModal = () => {
    setForm({
      nombre: "",
      documento: "",
      telefono: "",
      email: "",
      direccion: "",
    });

    setModoEdicion(false);
    setClienteEditandoId(null);
    setMostrarModal(true);
  };

  const cerrarModal = () => {
    setMostrarModal(false);
  };

  // Editar cliente
  const abrirEditar = (cliente) => {
    setForm({
      nombre: cliente.nombre || "",
      documento: cliente.documento || "",
      telefono: cliente.telefono || "",
      email: cliente.email || "",
      direccion: cliente.direccion || "",
    });

    setModoEdicion(true);

     // Guarda el id del cliente a editar
    setClienteEditandoId(cliente.id);
    setMostrarModal(true);
  };

  // Eliminar cliente
  const borrarCliente = async (id) => {
    // Pregunta antes de eliminar con una alerta
    const confirmar = confirm("¿Seguro que deseas eliminar este cliente?");

    // Si cancela, no hace nada
    if (!confirmar) return;

    try {
      // Elimina el cliente en el backend
      await eliminarCliente(id);

      // Quita el cliente de la tabla
      setClientes(clientes.filter((cliente) => cliente.id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  // Actualiza el formulario mientras escribes
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Actualiza solo el campo que cambió
    setForm({
      ...form,
      [name]: value,
    });
  };

  // Enviar formulario
  const handleSubmit = async (e) => {
    // Evita que la página se recargue
    e.preventDefault();

    // Valida campos obligatorios
    if (
      !form.nombre.trim() ||
      !form.documento.trim() ||
      !form.telefono.trim()
    ) {
      alert("El nombre, documento y teléfono son obligatorios");
      return;
    }

    try {
      setGuardando(true);

      // Si está editando, actualiza el cliente
      if (modoEdicion) {
        const clienteActualizado = await actualizarCliente(
          clienteEditandoId,
          form,
        );

        // Actualiza el cliente en la tabla
        setClientes(
          clientes.map((cliente) =>
            cliente.id === clienteEditandoId ? clienteActualizado : cliente,
          ),
        );
      } else {
        // Si no está editando, crea un cliente nuevo
        const nuevoCliente = await crearCliente(form);

        // Agrega el nuevo cliente a la tabla
        setClientes([...clientes, nuevoCliente]);
      }

      cerrarModal();
    } catch (error) {
      alert(error.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Clientes</h1>

        <button className="btn btn-primary" onClick={abrirModal}>
          Nuevo cliente
        </button>
      </div>

      {cargando && <p>Cargando clientes...</p>}

      {error && <p className="text-danger">{error}</p>}

      {!cargando && !error && (
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Documento</th>
              <th>Teléfono</th>
              <th>Email</th>
              <th>Dirección</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {clientes.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">
                  No hay clientes registrados
                </td>
              </tr>
            ) : (
              clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.id}</td>
                  <td>{cliente.nombre}</td>
                  <td>{cliente.documento}</td>
                  <td>{cliente.telefono}</td>
                  <td>{cliente.email}</td>
                  <td>{cliente.direccion}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => abrirEditar(cliente)}
                    >
                      Editar
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => borrarCliente(cliente.id)}
                    >
                      Borrar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      {mostrarModal && (
        <>
          <div className="modal show d-block" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <form onSubmit={handleSubmit}>
                  <div className="modal-header">
                    <h5 className="modal-title">
                      {modoEdicion ? "Editar cliente" : "Nuevo cliente"}
                    </h5>

                    <button
                      type="button"
                      className="btn-close"
                      onClick={cerrarModal}
                    ></button>
                  </div>

                  <div className="modal-body">
                    <div className="mb-3">
                      <label className="form-label">Nombre</label>
                      <input
                        type="text"
                        className="form-control"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        placeholder="Nombre del cliente"
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Documento</label>
                      <input
                        type="text"
                        className="form-control"
                        name="documento"
                        value={form.documento}
                        onChange={handleChange}
                        placeholder="Documento"
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Teléfono</label>
                      <input
                        type="text"
                        className="form-control"
                        name="telefono"
                        value={form.telefono}
                        onChange={handleChange}
                        placeholder="Teléfono"
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Correo electrónico"
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Dirección</label>
                      <textarea
                        className="form-control"
                        name="direccion"
                        value={form.direccion}
                        onChange={handleChange}
                        placeholder="Dirección"
                      ></textarea>
                    </div>
                  </div>

                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={cerrarModal}
                    >
                      Cancelar
                    </button>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={guardando}
                    >
                      {guardando
                        ? "Guardando..."
                        : modoEdicion
                          ? "Actualizar cliente"
                          : "Guardar cliente"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="modal-backdrop show"></div>
        </>
      )}
    </>
  );
}

export default Clientes;
