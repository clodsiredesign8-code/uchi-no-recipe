import { useState } from "react";
import { ThumbsUp } from "lucide-react";

import styles from "./ReactionButton.module.css";

export function ReactionButton({
  // -----------------------props------------------------
  // レシピごとの初期値を入れるため
  initialCount = 0,
  // 一覧と詳細で配置や大きさを個別で設定するため
  className = "",
}) {
  // ------------------------準備------------------------
  
  // リアクションアイコンの見た目を変えるための状態変数
  const [isLiked, setIsLiked] = useState(false);

  // recipeのreactionCountをベースに表示数を変化させる状態変数
  const [reactionCount, setReactionCount] = useState(initialCount);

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
    <button
      className={`${styles.reactionButton} ${className}`}
      type="button"
      onClick={handleLikeClick}
    >
      <ThumbsUp
        className={styles.reactionIcon}
        fill={isLiked ? "currentColor" : "none"}
      />
      <span className={`kei-3`}>{reactionCount}</span>
    </button>
  );
}