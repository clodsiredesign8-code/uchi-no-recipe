import { useContext } from "react";

import { AuthContext } from "../../../contexts/AuthContext";

import { PageTitle } from "../../../components/common/PageTitle/PageTitle";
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
        <PageTitle familyName="山田家" />
        <Button 
          variant="text"
          onClick={handleLogout}
        >ログアウト</Button>
      </div>
    </AppLayout>
  );
}
