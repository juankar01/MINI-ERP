import request from "supertest";
import app from "../app.js";
import pool from "../src/config/dbConnect.js";

describe("Pruebas del módulo clientes", () => {
  let clienteId;

  afterAll(async () => {
    if (clienteId) {
      await pool.query("DELETE FROM clientes WHERE id = $1", [clienteId]);
    }

    await pool.end();
  });

  test("Debe obtener la lista de clientes", async () => {
    const response = await request(app).get("/api/clientes");

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("clientes");
    expect(Array.isArray(response.body.clientes)).toBe(true);
  });

  test("Debe crear un cliente correctamente", async () => {
    const nuevoCliente = {
      nombre: "Cliente Prueba Jest",
      documento: "999999",
      telefono: "3000000000",
      email: "jest@test.com",
      direccion: "Dirección de prueba",
    };

    const response = await request(app)
      .post("/api/clientes")
      .send(nuevoCliente);

    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty("cliente");
    expect(response.body.cliente.nombre).toBe(nuevoCliente.nombre);

    clienteId = response.body.cliente.id;
  });

  test("Debe rechazar cliente sin campos obligatorios", async () => {
    const response = await request(app).post("/api/clientes").send({
      nombre: "",
      documento: "",
      telefono: "",
    });

    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty("message");
  });

  test("Debe actualizar un cliente", async () => {
    const datosActualizados = {
      nombre: "Cliente Actualizado Jest",
      documento: "999999",
      telefono: "3111111111",
      email: "actualizado@test.com",
      direccion: "Nueva dirección",
    };

    const response = await request(app)
      .put(`/api/clientes/${clienteId}`)
      .send(datosActualizados);

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("cliente");
    expect(response.body.cliente.nombre).toBe(datosActualizados.nombre);
  });

  test("Debe eliminar un cliente", async () => {
    const response = await request(app).delete(`/api/clientes/${clienteId}`);

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("cliente");

    clienteId = null;
  });
});