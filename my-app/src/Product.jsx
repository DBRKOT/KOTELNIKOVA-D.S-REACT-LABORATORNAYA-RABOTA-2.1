import { useParams } from "react-router-dom";
import { useContext, useState } from "react";
import { ThemeContext } from "./ThemeContext";

function Product() {
  const { id } = useParams();
  const { addToCart } = useContext(ThemeContext);
  const [count, setCount] = useState(0);// счетчик начально 0

  const handleAddToCart = () => {
    const product = { id: id, name: `Товар ${id}`, quantity: count };// создаетс товар с айди имя и количество
    addToCart(product);// добавляет в корзину
    setCount(0);// сбрасывает опять до 0
  };

  return (
    <div>
      <h2>Товар {id}</h2>
      
      <div>
        <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>-</button>
        <span>{count}</span>
        <button onClick={() => setCount(count + 1)}>+</button>
        <button onClick={() => setCount(0)}>Отмена</button>{/*взято из первой лабораторной*/}
      </div>
      
      <button onClick={handleAddToCart}>
        Добавить в корзину
      </button>{/*принажатии вызывает добавление в корзину  */}
    </div>
  );
}

export default Product;