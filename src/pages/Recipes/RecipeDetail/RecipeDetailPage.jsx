import { useParams } from "react-router";

import recipes from "../../../data/recipes.json"

import { AppLayout } from "../../../components/layout/AppLayout/AppLayout";

import styles from "./RecipeDetailPage.module.css";


// ======================ここからレシピ詳細のコンポーネント=========================
export function RecipeDetailPage() {
  // ★useパラメーターズ、つまりReact-Routerに定義されているパラメーターを使うフックを使用宣言
  const { recipeId } = useParams();

  // ★findを使ってrecipeIdつまり現在のこのページのURLの変数部分と同じidのレシピを探して
  // recipeに代入している
  const recipe = recipes.find((item) => item.id === recipeId);

  
  // -----------------ここからJSX----------------
  return (
    <AppLayout>
      <div className={styles.recipePage}>
        <h1>レシピ詳細ページ（開発中）</h1>
      </div>
    </AppLayout>
  );
}
