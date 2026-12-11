import { useContext } from "react";

import recipes from "../../../data/recipes.json"
import { AuthContext } from "../../../contexts/AuthContext";

import { PageTitle } from "../../../components/common/PageTitle/PageTitle";
import { AppLayout } from "../../../components/layout/AppLayout/AppLayout";
import { Button } from "../../../components/common/Button";

import { RecipeCard } from "./RecipeCard";

import styles from "./RecipeListPage.module.css";

// ======================ここからレシピ一覧のコンポーネント=========================
export function RecipeListPage() {

  // AuthContextからlogout関数を引用
  const { logout } = useContext(AuthContext);

  function handleLogout() {
    // AuthContextから受け取ったログアウト関数を実行
    logout();
  }
  
  // ----------------ここからJSX--------------
  return (
    <AppLayout>
      <div className={styles.recipePage}>
        <PageTitle familyName="山田家" />

        {/* レシピ一覧 */}
        <section className={styles.recipeGrid}>
          {/* JSONファイルのrecipes配列をrecipeとして1つづつ取り出して、 */}
          {/* その取り出したrecipeをpropsとしてRecipeCardに渡している */}
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </section>

        <Button 
          variant="text"
          onClick={handleLogout}
        >ログアウト</Button>
      </div>
    </AppLayout>
  );
}
