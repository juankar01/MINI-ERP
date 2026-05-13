import express from "express";
import cors from "cors";
import "dotenv/config";

import dbRoutes from "./src/routes/db.routes.js";
import clientesRoutes from "./src/routes/client.route.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/db", dbRoutes);
app.use("/api/clientes", clientesRoutes);

export default app;