import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Trash2, X } from "lucide-react";

import { getRecipeById, updateRecipe, deleteRecipe } from "../../../lib/recipesApi";
import { uploadRecipeImage, deleteRecipeImage } from "../../../lib/recipeImagesApi";

import { AppLayout } from "../../../components/layout/AppLayout/AppLayout";
import { PageHeading, PageTitle } from "../../../components/common/Heading";
import { ConfirmModal } from "../../../components/common/ConfirmModal/ConfirmModal"

import { RecipeForm } from "../components/RecipeForm/RecipeForm";

import styles from "./RecipeEditPage.module.css";
import { ActionButton } from "../../../components/common/Button";

// ================================= ここからコンポーネント関数 ==========================
export function RecipeEditPage() {
  // ========================== 準備 ===========================
  // 準備1.idをURLから取得
  const { recipeId } = useParams();
  const navigate = useNavigate();

  // 準備2.useState
  // レシピ関連
  const [ recipe, setRecipe ] = useState(null);
  const [ isLoading, setIsLoading ] = useState(true);
  const [ loadError, setLoadError ] = useState("");
  const [ saveError, setSaveError ] = useState("");

  // モーダル用
  const [ isModalOpen, setIsModalOpen ] = useState(false);

  // 削除処理関連
  // ★通信を伴う処理ではuseStateで通信中という状態を作る
  const [ isDeleting, setIsDeleting ] = useState(false);
  const [ deleteError, setDeleteError ] = useState("");

  // ----------------- 準備3.useEffectを定義し発動しておく ----------------------
  // 初回読み込みとrecipeId変化時にloadRecipeという一連の処理を実行する
  useEffect(() => {
    // 取得してrecipeに入れるloadRecipeを定義
    async function loadRecipe() {
      // 3-1.初期状態をセット
      setIsLoading(true);
      setLoadError("");

      // 3-2.getRecipeByIdで取得したレシピデータをloadedRecipeに入れ、状態変数recipeに入れる
      try {
        const loadedRecipe = await getRecipeById(recipeId);
        setRecipe(loadedRecipe);
      } catch (error) {
        console.error("レシピの取得に失敗しました", error)
        setLoadError("レシピが見つかりませんでした。")
      } finally {
        setIsLoading(false);
      }
    }

    loadRecipe();
  },[recipeId]);

  // ---------------- 準備4.保存ボタン押下時の処理を定義 --------------------
   async function handleUpdateRecipe(recipeValues) {
    // 4-1.初期状態をセット
    setSaveError("");

    // 4-2.updateRecipeを実行し結果を待つ
    try {
      
      // 4-2-1.【画像】先にstorageへの更新処理を行う
      // ★初期値として現在のimageUrlを入れる
      let storageImageUrl = recipe.imageUrl

      // 4-2-2.isImageRemovedなら、空にする
      if (recipeValues.isImageRemoved) {
        storageImageUrl = "";
      }

      // 【画像】入力欄のimageFileをstorageにアップロードする
      // （★storageに送るまでの間はrecipeValuesにimageFile要素がある）
      if (recipeValues.imageFile) {
        storageImageUrl = await uploadRecipeImage(recipeValues.imageFile);
      }

      // 4-2-3.updateRecipeに渡すときにrecipeValuesの中のimageUrlだけstorageから帰ってきたURLに差し替える
      await updateRecipe(recipeId, {
        // スプレッド構文でimageUrlの値のみ更新
        ...recipeValues, imageUrl: storageImageUrl,
      });

      // 4-2-4.updateRecipe後に古い画像があれば消す
      // imageUrlがあるが、今回発行されたstorageImageurlとは違うものがある場合
      if (recipe.imageUrl && recipe.imageUrl !== storageImageUrl) {
        await deleteRecipeImage(recipe.imageUrl);
      }
      
      // 4-2-5.最後に詳細画面へ遷移する
      navigate(`/recipes/${recipeId}`);



    } catch (error) {
      console.error("更新に失敗しました", error);
      setSaveError("更新できませんでした。もう一度お試しください。");
    }
  }

  // --------------- 準備5.削除ボタン押下時の処理を定義 -------------
  async function handleDeleteRecipe() {
    // 5-1.初期状態をセット（削除中にする）
    setIsDeleting(true);
    setDeleteError("");

    try {
      // 5-2.レシピIdをもとに削除処理を行い、その後レシピ一覧に遷移する
      await deleteRecipe(recipeId);

      // 5-3.storageから画像も消す
      // ?.は読み込まれてない場合にエラーにならないようにするための予防
      if (recipe?.imageUrl) {
        await deleteRecipeImage(recipe.imageUrl)
      }

      // 5-5.最後に一覧へ遷移
      navigate("/recipes");
    
    } catch (error) {
      // エラーをキャッチしたらエラーを表示して削除中を解除
      console.error("削除に失敗しました", error);
      setDeleteError("削除できませんでした。もう一度お試しください。");
      setIsDeleting(false);
    }
  }

  // =================================== ここからJSX =================================
  return (
    <AppLayout>
      <div className={styles.recipePage}>
        
        {/* ページタイトル */}
        <PageHeading
          title={<PageTitle variant="simple">レシピ編集</PageTitle>}
        />

        {/* 取得中 */}
        {isLoading && <p>読み込み中…</p>}

        {/* エラーがある場合 */}
        {!isLoading && loadError && <p>{loadError}</p>}

        {/* 正常に表示できる場合（エラーがなく、レシピデータがある） */}
        {!isLoading && recipe && (
          <section className={styles.editForm}>
            {/* 保存エラーが出たらここに表示する */}
            {saveError && <p>{saveError}</p>}

            <RecipeForm 
              // ★初期値として取得して状態変数に入れたrecipeを入れる
              initialValues={recipe}
              onSave={handleUpdateRecipe}
              submitLabel="保存する"
            />

            {/* レシピ削除ボタン */}
            <ActionButton
              type="button"
              width="full"
              variant="danger"
              icon={<Trash2 size={18}/>}
              onClick={() => setIsModalOpen(true)}
            >
              このレシピを削除する
            </ActionButton>

            {/* 削除処理のエラーがあれば表示 */}
            {deleteError && <p>{deleteError}</p>}

            {/* 削除確認モーダル */}
            <ConfirmModal
              // 表示を管理する状態変数を指定
              isOpen={isModalOpen}
              // 中身
              title="本当に削除しますか？"
              message="削除したデータは元に戻せません。"
              cancelIcon={<X size={18} />}
              cancelLabel="キャンセル"
              confirmIcon={<Trash2 size={18} />}
              confirmLabel="このレシピを削除する"
              // 動作時の処理
              onCancel={() => setIsModalOpen(false)}
              onConfirm={handleDeleteRecipe}
              isConfirming={isDeleting}
            />

          </section>
        )}

      </div>
    </AppLayout>
  );
}
