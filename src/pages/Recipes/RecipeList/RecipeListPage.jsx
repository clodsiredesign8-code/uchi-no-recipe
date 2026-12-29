import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";

import { AuthContext } from "../../../contexts/AuthContext";
import { getRecipes } from "../../../lib/recipesApi";

import { PageTitle } from "../../../components/common/PageTitle/PageTitle";
import { AppLayout } from "../../../components/layout/AppLayout/AppLayout";
import { ActionButton } from "../../../components/common/Button";
import { LinkButton } from "../../../components/common/Button";

import { RecipeCard } from "./RecipeCard";

import styles from "./RecipeListPage.module.css";

// ======================ここからレシピ一覧のコンポーネント=========================
export function RecipeListPage() {
  
  // ====================== 準備 ========================
  // 準備1.AuthContextからlogout関数を引用し、handlelogout関数に設定
  const { logout } = useContext(AuthContext);
  function handleLogout() {
    // AuthContextから受け取ったログアウト関数を実行
    logout();
  }

  // 準備2.レシピのデータ、取得状態、取得結果（エラー）を状態変数で管理
  const [ recipes, setRecipes ] = useState([]);
  const [ isLoading, setIsLoading ] = useState(true);
  const [ loadError, setLoadError ] = useState("");

  // ★準備3.useEffectで起こす処理を定義
  useEffect(() => {
    async function loadRecipes() {
      // 3-1.初期状態をセット
      setIsLoading(true);
      setLoadError("");

      // 3-2.
      try {
        const loadedRecipes = await getRecipes();
        // ★取得した結果を状態変数recipeにセット
        // （ここで一覧画面側で使える配列recipesにDBのデータが入る）
        setRecipes(loadedRecipes);
      } catch (error) {
        // getRecipesでerrorを投げられていた場合の処理
        console.error("レシピ一覧の取得に失敗しました",error);
        setLoadError("レシピ一覧の取得に失敗しました。");
      } finally {
        // 処理の最後に処理中をfalseにする
        setIsLoading(false);
      }
    }

    loadRecipes();
    // 依存配列に[]を設定し、初回描画時にuseEffectが発動して取得する
  }, []);

  // ----------------ここからJSX--------------
  return (
    <AppLayout>
      <div className={styles.recipePage}>
        {/* タイトルと作成ボタン */}
        <div className={styles.heading}>
          <PageTitle familyName="山田家" />

          <LinkButton
            to="/recipes/create"
            className={styles.createButton}
            variant="recipe"
            width="content"
          >
            レシピ作成
          </LinkButton>
        </div>

        {/* レシピ一覧 */}
        <section className={styles.recipeGrid}>
          {/* 読み込み中の表示 */}
          {isLoading && <p>読み込み中_</p>}

          {/* 読み込みエラーの表示 */}
          {!isLoading && loadError && <p>{loadError}</p>}
          
          {/* 登録レシピ0件の時の表示 */}
          {!isLoading && !loadError && recipes.length === 0 && (
            <p className={styles.statusMessage}>レシピはまだありません。</p>
          )}

          {!isLoading && !loadError && 
            recipes.map((recipe) =>(
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))
          }
        </section>
        
        
        <div className={styles.development}>
          <h2>開発用</h2>
          <Link className={styles.notFound} to="/recipes/not-found">
            レシピ未登録確認用
          </Link>

          <ActionButton variant="text" onClick={handleLogout}>
            ログアウト
          </ActionButton>
        </div>
      </div>
    </AppLayout>
  );
}
