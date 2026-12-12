import { useState } from "react";
import { ThumbsUp } from "lucide-react";

import styles from "./RecipeCard.module.css"
import { Link } from "react-router";

// ===================レシピカードのコンポーネント===================
export function RecipeCard({recipe}) {

  // ------------------------準備------------------------
  // リアクションアイコンの見た目を変えるための状態変数
  const [isLiked, setIsLiked] = useState(false);
  // recipeのreactionCountをベースに表示数を変化させる状態変数
  const [reactionCount, setReactionCount] = useState(recipe.reactionCount);

  // リアクションを押したときの処理を定義した関数
  function handleLikeClick() {
    // 準備：次のisLikedはボタンを押すのでその時のisLikedの状態の反対になる
    // つまりfalseなら次はtrueになるし、trueならfalseになる
    const nextIsLiked = !isLiked;
    // 処理1：ボタンを押されたらsetIsLiked関数を実行して現在とは逆の状態になる
    setIsLiked(nextIsLiked);
    // 処理2：nextIsLikedがtrueなら現在のカウントに1足して、falseなら-1する
    setReactionCount((currentCount) => currentCount +(nextIsLiked ? 1 : -1));
  }

  // --------------------ここから返すJSX-------------------
  return(
    <article className={styles.recipeCard}>
      {/* 画像とリアクションボタン */}
      <div className={styles.imageArea}>
        <img
          className={styles.recipeImage}
          src={recipe.thumbnail}
          alt={recipe.title}
        />
        {/* リアクションボタン */}
        <button
          className={styles.reactionButton}
          type="button"
          onClick={handleLikeClick}
        >
          <ThumbsUp
            className={styles.reactionIcon}
            fill={isLiked ? "currentColor" : "none"}
          />
          <span className={`kei-3`}>{reactionCount}</span>
        </button>
      </div>

      {/* 料理名 */}
      <h4 className={`heading-4 ${styles.recipeTitle}`}>
        {/* カード全体にかける透明なLink用のフィルター */}
        <Link
          // ★リンク先のURLのrecipeId変数にJSONファイルから引っ張ってきたidを入れている
          to={`/recipes/${recipe.id}`}
          className={styles.recipeTitleLink}
        >
          {recipe.title}
        </Link>
      </h4>

      {/* ひとこと */}
      <p className={`caption ${styles.recipeOneLine}`}>{recipe.oneLine}</p>
    </article>
  );
}