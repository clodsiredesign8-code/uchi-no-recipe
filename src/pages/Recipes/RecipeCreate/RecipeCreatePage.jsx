import { useNavigate } from "react-router";

import { createRecipe } from "../../../lib/recipesApi";

import { AppLayout } from "../../../components/layout/AppLayout/AppLayout";
import { RecipeForm } from "../components/RecipeForm/RecipeForm";

import styles from "./RecipeCreatePage.module.css";

export function RecipeCreatePage() {
  // -------------------------- 準備 -----------------------------
  // 準備1：保存後に詳細ページへ移動するためのNavigateを用意
  const navigate = useNavigate();

  // 準備2：RecipeFormのonSaveとして渡すhandleCreateRecipe関数を定義する
  // ★実際に通信を行うのはcreateRecipe。ここではそのcreateRecipeを呼び出して処理を作っている。
  async function handleCreateRecipe(recipeValues) {
    // try:失敗するかもしれない処理を記述。
    try {
      // 成功時処理1.引数を使ってcreateRecipeを実行し、その結果をsavedRecipeに入れる
      const savedRecipe = await createRecipe({
        title: recipeValues.title,
        oneLine: recipeValues.oneLine,
        ingredients: recipeValues.ingredients,
        steps: recipeValues.steps,
        memo: recipeValues.memo
      });

      // 成功時処理2.保存したレシピidのページへ遷移
      navigate(`/recipes/${savedRecipe.id}`);

    } catch (error) {
      // エラー時処理.通信に失敗して何かしらのエラーが出た時の処理
      console.error("保存に失敗しました", error);
    }
  }

  // ==================== JSX ====================
  return (
    <AppLayout>
      <div className={styles.recipePage}>
        <h1>レシピ作成</h1>
        <p className="caption">
          12/27supabaseへの登録は実装完了<br/>
          DBに登録が成功するとコンソールに保存できたレシピとして出力される<br/>
          ※ドットアイコンの順番入れ替え機能の実装はCRUD機能実装後に実装予定
        </p>

        {/* initialValuesは作成ページなのでなし。RecipeFormの方で、ない場合は空欄が1つずつ入るようになっている。 */}
        <RecipeForm 
          onSave={handleCreateRecipe}
          submitLabel="保存する"
        />
      </div>
    </AppLayout>
  );
}
