import { useNavigate } from "react-router";
import styles from "./LoginPage.module.css"; 

export function LoginPage() {
  const navigate = useNavigate();

  const email = import.meta.env.VITE_GUEST_EMAIL
  const password = import.meta.env.VITE_GUEST_PASSWORD

  function handleLogin() {
    navigate('/recipes');
  }

  return(
    <div>
      <h1 className={styles.title}>うちのレシピ</h1>
      <h2 className={styles.heading}>ログインページ</h2>
      <button onClick={handleLogin}>ログイン</button>
    </div>
  );
}