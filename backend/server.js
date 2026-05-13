import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT || 3200;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});