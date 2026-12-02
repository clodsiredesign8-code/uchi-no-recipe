import { useNavigate } from "react-router";
import { Button } from "../../components/common/Button";
import { AppLayout } from "../../components/layout/AppLayout/AppLayout";
import styles from "./LoginPage.module.css"; 

export function LoginPage() {
  const navigate = useNavigate();

  const email = import.meta.env.VITE_GUEST_EMAIL
  const password = import.meta.env.VITE_GUEST_PASSWORD

  function handleLogin() {
    navigate('/recipes');
  }
  function handleComponents() {
    navigate('/dev/components')
  }

  return(
    <AppLayout isLoggedIn={false}>
      <div>
        <h1 className={`heading-1`}>うちのレシピ</h1>
        <h2 className={styles.heading}>ログインページ</h2>
        <Button variant="primary" onClick={handleLogin}>ログイン</Button>
        <Button variant="secondary">アカウント登録</Button>

        <Button variant="text" onClick={handleComponents}>開発用コンポーネントページ</Button>
      </div>
    </AppLayout>
  );
}