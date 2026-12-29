import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Pencil, ArrowLeft } from 'lucide-react';

import { getRecipeById } from '../../../lib/recipesApi';

import { AppLayout } from '../../../components/layout/AppLayout/AppLayout';
import { PageHeading, PageTitle } from '../../../components/common/Heading';
import { ReactionButton } from '../components/ReactionButton/ReactionButton';
import { LinkButton } from '../../../components/common/Button';

import defaultThumbnail from "../../../assets/images/default-thumbnail.png";

import styles from './RecipeDetailPage.module.css';

// ============================== ここからコンポーネント関数=====================================
export function RecipeDetailPage() {

  // =================================== 準備 ==============================
  // 準備1.useParamsでURLに基づいてrecipeIdを定義
  // useパラメーターズ、つまりReact-Routerに定義されているパラメーターを使うフックを使用宣言
  const { recipeId } = useParams();

  // 準備2.レシピのデータ、取得状態、取得結果（エラー）を状態変数で管理
  const [ recipe, setRecipe ] = useState(null);
  const [ isLoading, setIsLoading ] = useState(true);
  const [ loadError, setLoadError ] = useState("");

  // ★準備3.useEffectで起こす処理を定義
  useEffect(() => {
    async function loadRecipe() {
      // 3-1.初期状態をセット
      setIsLoading(true);
      setLoadError("");

      // 3-2.レシピIdをもとにgetRecipeByIdでDBから該当のレシピデータを取得する一連の処理
      try {
        const loadedRecipe = await getRecipeById(recipeId);
        // ★取得した結果を状態変数recipeにセット
        // （ここで詳細画面側で使えるオブジェクトrecipeにDBのデータが入る）
        setRecipe(loadedRecipe);
      } catch (error) {
        // getRecipeByIdでerrorを投げられたいた場合の処理
        console.error("レシピの取得に失敗しました",error);
        setLoadError("レシピが見つかりませんでした。");
      } finally {
        // 処理の最後に処理中をfalseにする
        setIsLoading(false);
      }
    }

    loadRecipe();
    // 依存配列にrecipeIdを設定し、recipeIdが変わった時にuseEffectが発動して取得しなおす
  }, [recipeId]);

  // =========================== ここからJSX（正常時以外） =============================
  // 1.処理中（取得中）の表示
  if (isLoading) {
    return (
      <AppLayout>
        <div className={styles.notFound}>
          <p>読み込み中_</p>
        </div>
      </AppLayout>
    );
  }

  // 2.取得エラーまたはレシピが見つからないときの表示
  if ( loadError || !recipe) {
    return (
      <AppLayout>
        <div className={styles.notFound}>
          <h1 className={`heading-2`}>レシピが見つかりません</h1>
          {/* loadErrorの内容かレシピがなかった時の文言を表示 */}
          <p>{loadError || "指定されたレシピが見つかりませんでした。"}</p>
          <Link className={styles.backLink} to="/recipes">
            レシピ一覧に戻る
          </Link>
        </div>
      </AppLayout>
    )
  }

  // ============================= ここからJSX（取得後、正常時） ==========================
  return (
    <AppLayout>
      <div className={styles.recipeDetailPage}>
        {/* タイトルと編集ボタン */}
        <PageHeading
          title={<PageTitle variant="simple">{recipe.title}</PageTitle>}
          action={
            <LinkButton
              to={`/recipes/${recipe.id}/edit`}
              variant='secondary'
              icon={<Pencil size={18}/>}
            >
              編集する
            </LinkButton>}
        />

        {/* ここからレシピの内容 */}
        <article>
          <section className={styles.recipeOverview}>
            <div className={styles.imageArea}>
              {/* 画像 */}
              {/* （未実装のため）サムネイルがあれば表示 */}
              <img 
                className={styles.recipeImage} 
                src={recipe.thumbnail || defaultThumbnail} 
                alt={recipe.title} 
              />
                         
              {/* リアクションボタン */}
              {/* （未実装のため）一旦0を表示 */}
              <ReactionButton
                initialCount={recipe.reactionCount ?? 0}
                className={styles.reactionButtonLayout}
              />
            </div>

            {/* ひとこと */}
            <div className={styles.oneLine}>
              <h3 className={`kei-3`}>ひとこと</h3>
              <p>{recipe.oneLine}</p>
            </div>
          </section>

          <div className={styles.recipeContent}>
            {/* 材料 */}
            <section className={styles.ingredients}>
              <h2 className={`heading-2`}>材料</h2>
              <ul>
                {recipe.ingredients.map((ingredient) => (
                  <li key={ingredient.name}>
                    <span className={`text-medium`}>{ingredient.name}</span>
                    <span className={`text-medium`}>{ingredient.amount}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 作り方 */}
            <section className={styles.steps}>
              <h2 className={`heading-2`}>作り方</h2>
              <ol>
                {recipe.steps.map((step, index) => (
                  <li key={index}>
                    <span className={styles.stepNumber}>{index + 1}</span>
                    <span className={`text-medium ${styles.stepText}`}>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* メモ */}
            <section className={styles.memo}>
              <h2 className={`heading-2`}>メモ</h2>
              <p>{recipe.memo}</p>
            </section>
          </div>
        </article>

        {/* 一覧へ戻るボタン */}
        <LinkButton to={`/recipes`} width="content" icon={<ArrowLeft size={20} />}>
          レシピ一覧へ戻る
        </LinkButton>
      </div>
    </AppLayout>
  );
}
