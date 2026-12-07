import { useContext } from "react";

import { AuthContext } from "../../../contexts/AuthContext";

import { AppLayout } from "../../../components/layout/AppLayout/AppLayout";
import { Button } from "../../../components/common/Button";

import styles from "./RecipeListPage.module.css"

// ======================ここからレシピ一覧のコンポーネント=========================
export function RecipeListPage() {

  const { logout } = useContext(AuthContext);

  function handleLogout() {
    // AuthContextから受け取ったログアウト関数を実行
    logout();
  }

  return (
    <AppLayout>
      <div className={styles.reipePage}>
        <h1>レシピ一覧ページ（開発中）</h1>
        <Button 
          variant="text"
          onClick={handleLogout}
        >ログアウト</Button>
      </div>
    </AppLayout>
  );
}
