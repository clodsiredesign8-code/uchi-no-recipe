import styles from './PageTitle.module.css';

export function PageTitle ({ familyName = "うち" }) {
  return(
    <h1 className={styles.title}>
      <strong className={
        `kei-1-large ${styles.familyName}`}
      >{familyName}</strong>
      <span className={"kei-2"}>の</span>
      <span className={"kei-1-large"}>レシピ</span>
    </h1>
  );
}