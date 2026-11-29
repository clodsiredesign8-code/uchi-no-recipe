import { useNavigate } from "react-router";

export function LoginPage() {
  const navigate = useNavigate();

  const email = import.meta.env.VITE_GUEST_EMAIL
  const password = import.meta.env.VITE_GUEST_PASSWORD

  function Navigate() {
    navigate('/recipes');
  }

  return(
    <div>
      <h1>ログインページ</h1>
      <button onClick={Navigate}>ログイン</button>
    </div>
  );
}