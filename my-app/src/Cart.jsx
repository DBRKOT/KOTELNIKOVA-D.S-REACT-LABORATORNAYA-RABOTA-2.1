import { useContext } from "react"; // PLесь хук для доступа к контексту
import { ThemeContext } from "./ThemeContext";

function Cart() {
  const { cartItems } = useContext(ThemeContext);

  return (
    <div>
      <h2>Корзина</h2>
      {cartItems.length === 0 && <p>Корзина пуста</p>} 
      {cartItems.map((item, index) => (// где 0 идет проверка пусто в корзине или нет если да то корзина пуста,
      //еще мап преобразует элементыв jsx 
        <div key={index}>
          <h3>{item.name}</h3>
          <p>Количество: {item.quantity}</p>
        </div>//название каждоого товара
      ))}
    </div>
  );
}

export default Cart;