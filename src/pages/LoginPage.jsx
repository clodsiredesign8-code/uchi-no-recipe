import { useNavigate } from "react-router";

export function LoginPage() {
  const navigate = useNavigate();

  const email = import.meta.env.VITE_GUEST_EMAIL
  const password = import.meta.env.VITE_GUEST_PASSWORD

  function handleLogin() {
    navigate('/recipes');
  }

  return(
    <div>
      <h1>ログインページ</h1>
      <button onClick={handleLogin}>ログイン</button>
    </div>
  );
}