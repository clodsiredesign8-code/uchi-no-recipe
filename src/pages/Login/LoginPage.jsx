import { useNavigate } from "react-router";

import { Button } from "../../components/common/Button";
import { Input } from "../../components/common/Input/Input";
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
      <div className={styles.loginPage}>

        {/* ページタイトル */}
        <h1 className={styles.pageTitle}>
          うちのレシピ
        </h1>

        {/* ログインフォーム */}
        <section className={styles.loginSection}>
          {/* メールアドレス */}
          <Input
            label="メールアドレス"
            labelSize="large"
            name="name"
            placeholder="メールアドレスを入力"
          />
          {/* パスワード */}
          <Input
            label="パスワード"
            labelSize="large"
            type="password"
            name="password"
            placeholder="パスワードを入力"

          />
          {/* ログインボタン */}
          <Button variant="primary" onClick={handleLogin}>ログイン</Button>
          {/* PW忘れ */}
          <Button variant="text">パスワードをお忘れの方はこちら</Button>
        </section>

        <section className={styles.registrationSection}>
          <h2>初めてご利用の方</h2>
          <Button variant="secondary">アカウント登録</Button>
        </section>

        <Button variant="text" onClick={handleComponents}>開発用コンポーネントページ</Button>
      </div>
    </AppLayout>
  );
}