import { Link } from "react-router-dom";

const Item = ({ id, title, price, image }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{title}</h3>
      <img src={image} alt={title} style={{ width: "150px" }} />
      <p>Precio: ${price}</p>
      <Link to={`/detail/${id}`}>Ver detalle</Link>
    </div>
  );
};

export default Item;