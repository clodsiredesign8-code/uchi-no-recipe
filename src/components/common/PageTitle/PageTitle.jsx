import styles from './PageTitle.module.css';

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

export function PageTitle ({ familyName = "うち", size= "large" }) {
  // sizeに対応する設定がなければ`large`を使う
  const typography = typographyBySize[size] ?? typographyBySize.large;
  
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