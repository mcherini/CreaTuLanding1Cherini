import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "10px", background: "#ddd" }}>
      <h2>Mi Tienda</h2>
      <div>
        <a href="#">Inicio</a> | <a href="#">Productos</a> | <a href="#">Contacto</a>
      </div>
      <CartWidget />
    </nav>
  );
}

export default NavBar;
