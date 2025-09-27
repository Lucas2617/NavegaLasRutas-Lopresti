import { Link } from "react-router-dom";
import CartWidger from "./CartWidger";

const NavBar = () => {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px",
      backgroundColor: "#f0f0f0"
    }}>
      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/">Inicio</Link>
        <Link to="/category/electronics">Electrónica</Link>
        <Link to="/category/jewelery">Joyería</Link>
        <Link to="/category/men's clothing">Hombre</Link>
        <Link to="/category/women's clothing">Mujer</Link>
      </div>
      <CartWidger />
    </nav>
  );
};

export default NavBar;