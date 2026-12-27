import { Link } from 'react-router';

import { ReactionButton } from '../components/ReactionButton/ReactionButton';

import defaultThumbnail from "../../../assets/images/default-thumbnail.png";

import styles from './RecipeCard.module.css';

// ===================レシピカードのコンポーネント===================
export function RecipeCard({ recipe }) {
  // --------------------ここから返すJSX-------------------
  return (
    <article className={styles.recipeCard}>
      {/* 画像とリアクションボタン */}
      <div className={styles.imageArea}>
        <img 
          className={styles.recipeImage} 
          src={recipe.thumbnail || defaultThumbnail} 
          alt={recipe.title} 
        />
        {/* リアクションボタン */}
        <ReactionButton
          initialCount={recipe.reactionCount ?? 0}
          className={styles.reactionButtonPosition}
        />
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
