import { useState } from "react";
import { useNavigate } from "react-router";

import { createRecipe } from "../../../lib/recipesApi";
import { uploadRecipeImage } from "../../../lib/recipeImagesApi";

import { AppLayout } from "../../../components/layout/AppLayout/AppLayout";
import { PageHeading, PageTitle } from "../../../components/common/Heading";
import { RecipeForm } from "../components/RecipeForm/RecipeForm";

import styles from "./RecipeCreatePage.module.css";

export function RecipeCreatePage() {
  // -------------------------- 準備 -----------------------------
  // 準備1：保存後に詳細ページへ移動するためのNavigateを用意
  const navigate = useNavigate();

  // 準備2:保存処理のエラーを状態管理
  const [ saveError, setSaveError ] = useState("");

  // 準備3：RecipeFormのonSaveとして渡すhandleCreateRecipe関数を定義する
  // ★実際に通信を行うのはcreateRecipe。ここではそのcreateRecipeを呼び出して処理を作っている。
  async function handleCreateRecipe(recipeValues) {
    // 3-1.保存処理エラーを空欄に更新
    setSaveError("");

    // 3-2.通信処理を呼び出して行う。try:失敗するかもしれない処理を記述。
    try {
      // 【画像】先に画像のStorageへの保存処理を行う（戻り値として保存された画像のURLが返ってくる）
      // 戻り値が入る用の箱（storageで発行されたURLが入る）
      let storageImageUrl = "";

      // 【画像】レシピフォームから渡されてレシピ情報の中にimageFileというものがあれば
      // UploadRecipeImage関数を実行し、ストレージで発行された画像のURLを戻り値として受け取り変数へ代入
      if (recipeValues.imageFile) {
        storageImageUrl = await uploadRecipeImage(recipeValues.imageFile);
      }


      // 3-3.引数を使ってcreateRecipeを実行し、その結果をsavedRecipeに入れる
      const savedRecipe = await createRecipe({
        title: recipeValues.title,
        oneLine: recipeValues.oneLine,
        ingredients: recipeValues.ingredients,
        steps: recipeValues.steps,
        memo: recipeValues.memo,
        imageUrl: storageImageUrl,
      });

      // 3-4.保存したレシピidのページへ遷移
      navigate(`/recipes/${savedRecipe.id}`);

    } catch (error) {
      // エラー時処理.通信に失敗して何かしらのエラーが出た時の処理
      console.error("保存に失敗しました", error);
      setSaveError("保存に失敗しました。もう一度お試しください。");
    }
  }

  // ====================================== JSX =====================================
  return (
    <AppLayout>
      <div className={styles.recipePage}>

        {/* ページタイトル */}
        <PageHeading
          title={<PageTitle variant="simple">レシピ作成</PageTitle>}
        />

        {/* 開発用注釈 */}
        <p className="caption">
          ※ドットアイコンの順番入れ替え機能の実装はCRUD機能実装後に実装予定
        </p>
        
        {/* 保存処理のエラー表示 */}
        {saveError && <p className="caption">{saveError}</p>}

        {/* レシピ入力欄 */}
        {/* initialValuesは作成ページなのでなし。RecipeFormの方で、ない場合は空欄が1つずつ入るようになっている。 */}
        <RecipeForm 
          onSave={handleCreateRecipe}
          submitLabel="保存する"
        />
      </div>
    </AppLayout>
  );
}
