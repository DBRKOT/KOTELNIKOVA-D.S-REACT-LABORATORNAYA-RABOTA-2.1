import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  function handleLogin() {
    const isAuth = true;

    if (isAuth) {
      navigate("/dashboard");// переход после логина
    } else {
      alert("Ошибка авторизации");
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Страница входа</h2>
      <button onClick={handleLogin}>Войти</button>
      <div>
        <Link to="/" style={{ marginRight: "10px" }}>Вернуться на главную</Link>
      </div>
    </div>
  );
}
