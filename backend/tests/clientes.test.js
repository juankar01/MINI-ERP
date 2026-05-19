// Permite hacer peticiones de prueba a la API
import request from "supertest";

// Importa la app de Express sin prender el servidor
import app from "../app.js";

// Importa la conexión a la base de datos
import pool from "../src/config/dbConnect.js";

// Agrupa las pruebas del módulo clientes
describe("Pruebas del módulo clientes", () => {
  // Guarda el id del cliente que se crea en la prueba
  let clienteId;

  // Se ejecuta al final de todas las pruebas
  afterAll(async () => {
    // Borra el cliente de prueba si todavía existe
    if (clienteId) {
      await pool.query("DELETE FROM clientes WHERE id = $1", [clienteId]);
    }

    // Cierra la conexión con la base de datos
    await pool.end();
  });

  // Prueba para obtener todos los clientes
  test("Debe obtener la lista de clientes", async () => {
    // Hace una petición GET a clientes
    const response = await request(app).get("/api/clientes");

    // Verifica que la respuesta sea correcta
    expect(response.statusCode).toBe(200);

    // Verifica que venga la propiedad clientes
    expect(response.body).toHaveProperty("clientes");

    // Verifica que clientes sea una lista
    expect(Array.isArray(response.body.clientes)).toBe(true);
  });

  // Prueba para crear un cliente
  test("Debe crear un cliente correctamente", async () => {
    // Datos de prueba para crear el cliente
    const nuevoCliente = {
      nombre: "Cliente Prueba Jest",
      documento: "999999",
      telefono: "3000000000",
      email: "jest@test.com",
      direccion: "Dirección de prueba",
    };

    // Envía los datos al endpoint de crear cliente
    const response = await request(app)
      .post("/api/clientes")
      .send(nuevoCliente);

    // Verifica que el cliente se haya creado
    expect(response.statusCode).toBe(201);

    // Verifica que la respuesta traiga el cliente
    expect(response.body).toHaveProperty("cliente");

    // Verifica que el nombre sea el mismo enviado
    expect(response.body.cliente.nombre).toBe(nuevoCliente.nombre);

    // Guarda el id para usarlo después
    clienteId = response.body.cliente.id;
  });

  // Prueba para validar campos obligatorios
  test("Debe rechazar cliente sin campos obligatorios", async () => {
    // Envía datos vacíos para probar la validación
    const response = await request(app).post("/api/clientes").send({
      nombre: "",
      documento: "",
      telefono: "",
    });

    // Verifica que responda error 400
    expect(response.statusCode).toBe(400);

    // Verifica que venga un mensaje de error
    expect(response.body).toHaveProperty("message");
  });

  // Prueba para actualizar un cliente
  test("Debe actualizar un cliente", async () => {
    // Nuevos datos para actualizar el cliente
    const datosActualizados = {
      nombre: "Cliente Actualizado Jest",
      documento: "999999",
      telefono: "3111111111",
      email: "actualizado@test.com",
      direccion: "Nueva dirección",
    };

    // Envía la actualización al cliente creado
    const response = await request(app)
      .put(`/api/clientes/${clienteId}`)
      .send(datosActualizados);

    // Verifica que la actualización fue correcta
    expect(response.statusCode).toBe(200);

    // Verifica que venga el cliente actualizado
    expect(response.body).toHaveProperty("cliente");

    // Verifica que el nombre haya cambiado
    expect(response.body.cliente.nombre).toBe(datosActualizados.nombre);
  });

  // Prueba para eliminar un cliente
  test("Debe eliminar un cliente", async () => {
    // Elimina el cliente creado en la prueba
    const response = await request(app).delete(`/api/clientes/${clienteId}`);

    // Verifica que se eliminó correctamente
    expect(response.statusCode).toBe(200);

    // Verifica que venga el cliente eliminado
    expect(response.body).toHaveProperty("cliente");

    // Limpia la variable porque ya se eliminó
    clienteId = null;
  });
});