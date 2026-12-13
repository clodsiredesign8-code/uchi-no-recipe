import { Link, useParams } from "react-router";
import { Pencil, ArrowLeft } from "lucide-react";

import recipes from "../../../data/recipes.json"

import { AppLayout } from "../../../components/layout/AppLayout/AppLayout";
import { ReactionButton } from "../../../components/common/ReactionButton/ReactionButton";
import { LinkButton } from "../../../components/common/Button/LinkButton";

import styles from "./RecipeDetailPage.module.css";


// ======================ここからレシピ詳細のコンポーネント=========================
export function RecipeDetailPage() {
  // ★useパラメーターズ、つまりReact-Routerに定義されているパラメーターを使うフックを使用宣言
  const { recipeId } = useParams();

  // ★findを使ってrecipeIdつまり現在のこのページのURLの変数部分と同じidのレシピを探して
  // recipeに代入している
  const recipe = recipes.find((item) => item.id === recipeId);

  // -------------------------ここからJSX----------------------
  // もし、レシピがみつからなかった時にエラーにならないように先にエラー時の処理を記述
  if(!recipe) {
    return (
      <AppLayout>
        <div className={styles.notFound}>
          <h1 className={`heading-2`}>レシピが見つかりません</h1>
          <p>指定されたレシピが見つかりませんでした。</p>
          <Link className={styles.backLink} to="/recipes">
            レシピ一覧に戻る
          </Link>
        </div>
      </AppLayout>
    );
  }

  // ------------ここから正常時のJSX----------------
  return (
    <AppLayout>
      <div className={styles.recipeDetailPage}>

        {/* タイトルと編集ボタン */}
        <div className={styles.recipeHeading}>
          <h1 className={`kei-1 ${styles.recipeTitle}`}>{recipe.title}</h1>

          <LinkButton
            to={`/recipes/${recipe.id}/edit`} 
            variant="secondary"
            width="small"
            icon={<Pencil size={20}/>}
            className={styles.editButton}
          >
            編集する
          </LinkButton>
        </div>
        
        {/* ここからレシピの内容 */}
        <article>
          <section className={styles.recipeOverview}>
            <div className={styles.imageArea}>
              {/* 画像 */}
              <img 
                className={styles.recipeImage}
                src={recipe.thumbnail}
                alt={recipe.title}
              />
              {/* リアクションボタン */}
              <ReactionButton
                initialCount={recipe.reactionCount}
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
                    <span 
                      className={`text-medium ${styles.stepText}`}
                    >
                      {step}
                    </span>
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
        <LinkButton
          to={`/recipes`}

          icon={<ArrowLeft size={20}/>}
        >
          レシピ一覧へ戻る
        </LinkButton>
      </div>
    </AppLayout>
  );
}
