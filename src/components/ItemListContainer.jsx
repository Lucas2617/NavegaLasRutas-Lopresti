import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Item from "./Item";

const ItemListContainer = ({ greeting }) => {
  const { catId } = useParams();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const url = catId
      ? `https://fakestoreapi.com/products/category/${encodeURIComponent(catId)}`
      : "https://fakestoreapi.com/products";

    fetch(url)
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error("Error al cargar productos", err));
  }, [catId]);

  return (
    <div>
      <h2>{greeting}</h2>
      {items.map((item) => (
        <Item key={item.id} {...item} />
      ))}
    </div>
  );
};

export default ItemListContainer;