import { useNavigate } from "react-router";

import { AppLayout } from "../../components/layout/AppLayout/AppLayout";
import { Button } from "../../components/common/Button";

import styles from "./RecipeListPage.module.css"

export function RecipeListPage() {
  const navigate = useNavigate();

  function handleBack() {
    navigate('/');
  }

  return (
    <AppLayout>
      <div className={styles.reipePage}>
        <h1>レシピ一覧ページ（開発中）</h1>
        <Button 
          variant="text"
          onClick={handleBack}
        >ログインページに戻る</Button>
      </div>
    </AppLayout>
  );
}