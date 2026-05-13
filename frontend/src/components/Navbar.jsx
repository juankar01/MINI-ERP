function Navbar() {
  return (
    <nav className="navbar navbar-light bg-light px-4">
      <span className="navbar-brand mb-0 h1">Panel Administrativo</span>

      <div className="d-flex align-items-center gap-3 text-center">
        <p className="mb-0">Hola, Administrador</p>
        <button className="btn btn-outline-danger btn-sm">Cerrar sesión</button>
      </div>
    </nav>
  );
}

export default Navbar;
