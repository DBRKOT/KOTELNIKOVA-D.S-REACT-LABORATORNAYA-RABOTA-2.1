import { createContext, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState("light");
    const [cartItems, setCartItems] = useState([]);// массив товаров (пустой)

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    const addToCart = (product) => {
        const newCartItems = cartItems.concat(product);// concat надо для добавления массивов
        setCartItems(newCartItems);// обновление состояния
    };// добавление товаров в корзину

    return (
        <ThemeContext.Provider value={{ 
            theme, 
            toggleTheme, 
            cartItems, 
            addToCart 
        }}> {children} 
        </ThemeContext.Provider>// передача данных детям
    );
};