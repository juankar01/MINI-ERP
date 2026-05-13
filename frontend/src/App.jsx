import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login/Login";
import Clientes from "./pages/Clientes/Clientes";
import Productos from "./pages/Productos/Productos";
import Ventas from "./pages/Ventas/Ventas";
import Proveedores from "./pages/Proovedores/Proveedores";
import DashboardLayout from "./layouts/DashboardLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/clientes"
          element={
            <DashboardLayout>
              <Clientes />
            </DashboardLayout>
          }
        />
        <Route
          path="/productos"
          element={
            <DashboardLayout>
              <Productos />
            </DashboardLayout>
          }
        />
        <Route
          path="/ventas"
          element={
            <DashboardLayout>
              <Ventas />
            </DashboardLayout>
          }
        />
        <Route
          path="/proveedores"
          element={
            <DashboardLayout>
              <Proveedores />
            </DashboardLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
