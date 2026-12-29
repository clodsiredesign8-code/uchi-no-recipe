import styles from './PageTitle.module.css';

// sizeで指定されたものごとに文字サイズを変える設定を定義
const typographyBySize = {
  large: {
    familyName: "kei-1-large",
    particle: "kei-2",
    recipe: "kei-1-large",
  },

  // ハンバーガーメニュー用
  small: {
    familyName: "kei-2",
    particle: "kei-4",
    recipe: "kei-3",
  },
};

export function PageTitle ({
  variant = "family",
  familyName = "うち", 
  size= "large",
  children,
}) {
  // =================== 準備 ====================
  // sizeに対応する文字設定を選ぶ。なければlargeを使う
  const typography = typographyBySize[size] ?? typographyBySize.large;
  

  // ===================== JSX =====================
  // variantが"simple"の場合はこっちを返す
  if (variant === "simple") {
    return <h1 className={`kei-1 ${styles.simpleTitle}`}>{children}</h1>;
  }

  // 指定がなければ"うちのレシピ"を返す
  return(
    <h1 className={styles.title}>
      <strong className={
        `${typography.familyName} ${styles.familyName}`}
      >{familyName}</strong>
      <span className={typography.particle}>の</span>
      <span className={typography.recipe}>レシピ</span>
    </h1>
  );
}